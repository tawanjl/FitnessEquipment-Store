import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Order } from './order.entity';


@Entity('order_items')
export class OrderItem {
@PrimaryGeneratedColumn()
id: number;


@Column()
productId: number;


@Column()
name: string;


@Column('decimal', { precision: 10, scale: 2 })
price: number;


@Column()
qty: number;


@ManyToOne(() => Order, (o) => o.items, { onDelete: 'CASCADE' })
order: Order;
}