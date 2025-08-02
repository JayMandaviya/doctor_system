import { AppointmentService } from './appointment.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { AvailableSlotDto } from './dto/available-slot.dto';
export declare class AppointmentController {
    private readonly svc;
    constructor(svc: AppointmentService);
    findAll(): Promise<import("./appointment.entity").Appointment[]>;
    available(dto: AvailableSlotDto): Promise<any[]>;
    book(dto: CreateAppointmentDto): Promise<import("./appointment.entity").Appointment>;
}
