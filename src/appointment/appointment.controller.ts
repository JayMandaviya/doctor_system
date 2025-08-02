import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AvailableSlotDto } from './dto/available-slot.dto';

@Controller('appointments')
export class AppointmentController {
  constructor(private readonly svc: AppointmentService) {}

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Post('available-slots')
  available(@Body() dto: AvailableSlotDto) {
    return this.svc.availableSlots(dto);
  }

  @Post()
  book(@Body() dto: CreateAppointmentDto) {
    return this.svc.book(dto);
  }
}
