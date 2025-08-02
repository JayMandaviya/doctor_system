import { IsNotEmpty, IsISO8601, IsInt } from 'class-validator';

export class CreateAppointmentDto {
  @IsInt()
  doctorId!: number;

  @IsNotEmpty()
  @IsISO8601()
  start!: string;

  @IsNotEmpty()
  @IsISO8601()
  end!: string;

  @IsNotEmpty()
  patientName!: string;
}
