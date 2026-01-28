import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { OrderItemDto } from './order-item.dto';
import { Type } from 'class-transformer';

export class CreateOrderDto {
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
  // @IsNumber()
  // @IsPositive()
  // totalAmount: number;
  // @IsNumber()
  // @IsPositive()
  // totalItems: number;
  // @IsEnum(OrderStatus, {
  //   message: 'solo, CANCELLED, PENDING, DELIVERED',
  // })
  // @IsOptional()
  // status: OrderStatus = OrderStatus.PENDING;
  // @IsBoolean()
  // @IsOptional()
  // paid: boolean = false;
}
