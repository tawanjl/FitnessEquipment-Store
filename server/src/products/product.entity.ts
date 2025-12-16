import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { Type } from 'class-transformer';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column({ default: true })
  @Type(() => Boolean)
  inStock: boolean;

  @Column({ nullable: true })
  description?: string;

  @Column({ nullable: true })
  imageUrl?: string; // เก็บพาธรูป
}
