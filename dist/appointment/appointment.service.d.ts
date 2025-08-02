import { Repository } from "typeorm";
import { Appointment } from "./appointment.entity";
import { DoctorService } from "../doctor/doctor.service";
import { CreateAppointmentDto } from "./dto/create-appointment.dto";
import { AvailableSlotDto } from "./dto/available-slot.dto";
export declare class AppointmentService {
    private repo;
    private doctorService;
    constructor(repo: Repository<Appointment>, doctorService: DoctorService);
    availableSlots(dto: AvailableSlotDto): Promise<any[]>;
    book(dto: CreateAppointmentDto): Promise<Appointment>;
    findAll(): Promise<Appointment[]>;
}
