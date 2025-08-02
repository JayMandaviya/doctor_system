import { IsNotEmpty, IsISO8601 } from 'class-validator';

export class AvailableSlotDto {
  @IsNotEmpty()
  @IsISO8601()
  from!: string;

  @IsNotEmpty()
  @IsISO8601()
  to!: string;
}
