import { Prisma, OrderStatus } from '@prisma/client';

export type OrderItemResult = {
  id: string;
  quantity: number;
  unitPrice: Prisma.Decimal;
  product: {
    id: string;
    name: string;
  };
};

export type OrderResult = {
  id: string;
  status: OrderStatus;
  total: Prisma.Decimal;
  createdAt: Date;
  items: OrderItemResult[];
};

export type OrderDetailResult = OrderResult & {
  updatedAt: Date;
};

export type OrderItemInput = {
  productId: string;
  quantity: number;
  unitPrice: Prisma.Decimal;
};
