import { Repository } from "typeorm";
import { Doctor } from "./doctor.entity";
import { CreateDoctorDto } from "./dto/create-doctor.dto";
export declare class DoctorService {
    private repo;
    constructor(repo: Repository<Doctor>);
    findAll(): Promise<Doctor[]>;
    create(dto: CreateDoctorDto): Promise<Doctor>;
    findOne(id: number): Promise<Doctor | null>;
}
