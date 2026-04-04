import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Role } from '@prisma/client';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(sellerId: string, dto: CreateProductDto) {
    return this.prisma.product.create({
      data: {
        ...dto,
        sellerId,
      },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        createdAt: true,
        seller: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.product.findMany({
      where: { isActive: true },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        createdAt: true,
        seller: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async findById(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        seller: {
          select: {
            name: true,
          },
        },
      },
    });

    if (!product || !product.isActive) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  async update(
    id: string,
    userId: string,
    userRole: Role,
    dto: UpdateProductDto,
  ) {
    const product = await this.prisma.product.findUnique({ where: { id } });

    if (!product || !product.isActive) {
      throw new NotFoundException('Product not found');
    }

    if (product.sellerId !== userId && userRole !== Role.ADMIN) {
      throw new ForbiddenException(
        'You do not have permission to update this product',
      );
    }

    return this.prisma.product.update({
      where: { id },
      data: dto,
      select: {
        id: true,
        name: true,
        description: true,
        price: true,
        stock: true,
        createdAt: true,
        updatedAt: true,
        seller: {
          select: {
            name: true,
          },
        },
      },
    });
  }

  async remove(id: string, userId: string, userRole: Role) {
    const product = await this.prisma.product.findUnique({ where: { id } });

    if (!product || !product.isActive) {
      throw new NotFoundException('Product not found');
    }

    if (product.sellerId !== userId && userRole !== Role.ADMIN) {
      throw new ForbiddenException(
        'You do not have permission to delete this product',
      );
    }

    return this.prisma.product.update({
      where: { id },
      data: { isActive: false },
    });
  }
}
