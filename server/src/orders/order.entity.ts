import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { OrderItem } from './order-item.entity';


@Entity('orders')
export class Order {
@PrimaryGeneratedColumn()
id: number;


@Column()
customerName: string;


@Column()
address: string;


@Column('decimal', { precision: 10, scale: 2 })
total: number;


@Column({ default: 'PAID' })
status: 'PAID' | 'SHIPPING' | 'DELIVERED';


@OneToMany(() => OrderItem, (it) => it.order, { cascade: true, eager: true })
items: OrderItem[];
}