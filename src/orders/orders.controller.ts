import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseUUIDPipe,
  UseGuards,
  HttpCode,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { JwtGuard } from '../auth/guards/jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@Controller('orders')
@UseGuards(JwtGuard, RolesGuard)
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @HttpCode(201)
  @Roles(Role.CUSTOMER, Role.ADMIN)
  create(
    @CurrentUser() user: { id: string; role: Role },
    @Body() dto: CreateOrderDto,
  ) {
    return this.ordersService.create(user.id, dto);
  }

  @Get()
  @Roles(Role.CUSTOMER, Role.ADMIN)
  findMyOrders(@CurrentUser() user: { id: string; role: Role }) {
    return this.ordersService.findMyOrders(user.id);
  }

  @Get(':id')
  @Roles(Role.CUSTOMER, Role.ADMIN)
  findById(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: { id: string; role: Role },
  ) {
    return this.ordersService.findById(id, user.id);
  }
}
