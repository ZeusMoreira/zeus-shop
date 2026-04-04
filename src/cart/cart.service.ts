import { Injectable } from '@nestjs/common';
import { InjectRedis } from '@nestjs-modules/ioredis';
import Redis from 'ioredis';
import { AddCartItemDto } from './dto/add-cart-item.dto';

export interface CartItem {
  productId: string;
  quantity: number;
}

@Injectable()
export class CartService {
  private readonly TTL = 60 * 60 * 24 * 7; // 7 days in seconds

  constructor(@InjectRedis() private readonly redis: Redis) {}

  private getKey(userId: string): string {
    return `cart:${userId}`;
  }

  async getCart(userId: string): Promise<CartItem[]> {
    const data = await this.redis.get(this.getKey(userId));
    return data ? JSON.parse(data) : [];
  }

  async addItem(userId: string, dto: AddCartItemDto): Promise<CartItem[]> {
    const cart = await this.getCart(userId);
    const index = cart.findIndex((item) => item.productId === dto.productId);

    if (index >= 0) {
      cart[index].quantity += dto.quantity;
    } else {
      cart.push({ productId: dto.productId, quantity: dto.quantity });
    }

    await this.redis.set(
      this.getKey(userId),
      JSON.stringify(cart),
      'EX',
      this.TTL,
    );
    return cart;
  }

  async removeItem(userId: string, productId: string): Promise<CartItem[]> {
    const cart = await this.getCart(userId);
    const updated = cart.filter((item) => item.productId !== productId);
    await this.redis.set(
      this.getKey(userId),
      JSON.stringify(updated),
      'EX',
      this.TTL,
    );
    return updated;
  }

  async clearCart(userId: string): Promise<void> {
    await this.redis.del(this.getKey(userId));
  }
}
