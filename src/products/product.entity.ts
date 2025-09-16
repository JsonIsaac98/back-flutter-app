// src/products/product.entity.ts
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  code: string;

  @Column()
  label: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  flavor: string;

  @Column()
  pack: string;

  @Column()
  size: string;
}
