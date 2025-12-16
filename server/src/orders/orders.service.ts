import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './order.entity';
import { OrderItem } from './order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order) private readonly orderRepo: Repository<Order>,
    @InjectRepository(OrderItem)
    private readonly itemRepo: Repository<OrderItem>,
  ) {}

  findAll() {
    return this.orderRepo.find();
  }

  async create(dto: CreateOrderDto) {
    const total = dto.items.reduce((s, it) => s + Number(it.price) * it.qty, 0);
    const order = this.orderRepo.create({
      customerName: dto.customerName,
      address: dto.address,
      total,
      status: 'PAID', // mock: ชำระเงินสำเร็จ
      items: dto.items.map((it) => this.itemRepo.create(it)),
    });
    return this.orderRepo.save(order);
  }

  async ship(id: number) {
    const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) return null;
    order.status = 'SHIPPING';
    return this.orderRepo.save(order);
  }

  async deliver(id: number) {
    const order = await this.orderRepo.findOne({ where: { id } });
    if (!order) return null;
    order.status = 'DELIVERED';
    return this.orderRepo.save(order);
  }
}
