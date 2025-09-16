import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemsRepo: Repository<OrderItem>,
  ) {}

  async create(dto: CreateOrderDto): Promise<Order> {
    const order = new Order();
    order.userId = dto.userId;
    order.createdAt = new Date();

    order.items = dto.items.map((i) => {
      const item = new OrderItem();
      item.productId = i.productId;
      item.quantity = i.quantity;
      item.price = i.price;
      return item;
    });

    return this.ordersRepo.save(order);
  }

  async findAll(): Promise<Order[]> {
    return this.ordersRepo.find({ relations: ['items'] });
  }
}
