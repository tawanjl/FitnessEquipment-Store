import { Body, Controller, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';


@Controller('api/orders')
export class OrdersController {
constructor(private readonly service: OrdersService) {}


@Get()
findAll() { return this.service.findAll(); }


@Post()
create(@Body() dto: CreateOrderDto) { return this.service.create(dto); }


@Put(':id/ship')
ship(@Param('id', ParseIntPipe) id: number) { return this.service.ship(id); }


@Put(':id/deliver')
deliver(@Param('id', ParseIntPipe) id: number) { return this.service.deliver(id); }
}