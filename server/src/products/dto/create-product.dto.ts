import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateProductDto {
@IsString() @IsNotEmpty()
name: string;


@IsNumber()
price: number;


@IsBoolean()
inStock: boolean;


@IsString() @IsOptional()
description?: string;

@IsString()
@IsOptional()
imageUrl?: string;

}

