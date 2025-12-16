import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

class CreateOrderItemDto {
  @IsNumber() productId: number;
  @IsString() name: string;
  @IsNumber() price: number;
  @IsNumber() qty: number;
}

export class CreateOrderDto {
  @IsString()
  @IsNotEmpty()
  customerName: string;
  @IsString()
  @IsNotEmpty()
  address: string;
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items: CreateOrderItemDto[];
}
