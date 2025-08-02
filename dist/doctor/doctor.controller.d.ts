import { DoctorService } from './doctor.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
export declare class DoctorController {
    private readonly svc;
    constructor(svc: DoctorService);
    findAll(): Promise<import("./doctor.entity").Doctor[]>;
    create(dto: CreateDoctorDto): Promise<import("./doctor.entity").Doctor>;
}
