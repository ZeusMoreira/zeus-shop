import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CartService, CartItem } from '../cart/cart.service';
import {
  OrderDetailResult,
  OrderItemInput,
  OrderResult,
} from './types/order.types';

const ORDER_SELECT = {
  id: true,
  status: true,
  total: true,
  createdAt: true,
  items: {
    select: {
      id: true,
      quantity: true,
      unitPrice: true,
      product: {
        select: { id: true, name: true },
      },
    },
  },
} satisfies Prisma.OrderSelect;

const ORDER_DETAIL_SELECT = {
  ...ORDER_SELECT,
  updatedAt: true,
} satisfies Prisma.OrderSelect;

@Injectable()
export class OrdersService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly cartService: CartService,
  ) {}

  async create(buyerId: string): Promise<OrderResult> {
    const cartItems = await this.cartService.getCart(buyerId);

    if (cartItems.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    const order = await this.prisma.$transaction(
      async (tx): Promise<OrderResult> => {
        const productMap = await this.fetchAndValidateProducts(tx, cartItems);
        const { total, orderItems } = await this.processItems(
          tx,
          cartItems,
          productMap,
        );

        return tx.order.create({
          data: {
            buyerId,
            total,
            items: { create: orderItems },
          },
          select: ORDER_SELECT,
        });
      },
    );

    await this.cartService.clearCart(buyerId);

    return order;
  }

  async findMyOrders(buyerId: string): Promise<OrderResult[]> {
    return await this.prisma.order.findMany({
      where: { buyerId },
      select: ORDER_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string, buyerId: string): Promise<OrderDetailResult> {
    const order = await this.prisma.order.findUnique({
      where: { id, buyerId },
      select: ORDER_DETAIL_SELECT,
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  private async fetchAndValidateProducts(
    tx: Prisma.TransactionClient,
    items: CartItem[],
  ): Promise<Map<string, Prisma.ProductGetPayload<object>>> {
    const productIds = items.map((i) => i.productId);

    const products = await tx.product.findMany({
      where: { id: { in: productIds }, isActive: true },
    });

    if (products.length !== productIds.length) {
      throw new NotFoundException('One or more products not found');
    }

    return new Map(products.map((p) => [p.id, p]));
  }

  private async processItems(
    tx: Prisma.TransactionClient,
    items: CartItem[],
    productMap: Map<string, Prisma.ProductGetPayload<object>>,
  ): Promise<{ total: Prisma.Decimal; orderItems: OrderItemInput[] }> {
    let total = new Prisma.Decimal(0);
    const orderItems: OrderItemInput[] = [];

    for (const item of items) {
      const product = productMap.get(item.productId);

      if (!product) {
        throw new NotFoundException(`Product ${item.productId} not found`);
      }

      await this.decrementStock(tx, product, item.quantity);

      total = total.add(product.price.mul(item.quantity));

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        unitPrice: product.price,
      });
    }

    return { total, orderItems };
  }

  private async decrementStock(
    tx: Prisma.TransactionClient,
    product: Prisma.ProductGetPayload<object>,
    quantity: number,
  ): Promise<void> {
    const updated = await tx.product.updateMany({
      where: { id: product.id, stock: { gte: quantity } },
      data: { stock: { decrement: quantity } },
    });

    if (updated.count === 0) {
      throw new BadRequestException(
        `Insufficient stock for product ${product.name}`,
      );
    }
  }
}
