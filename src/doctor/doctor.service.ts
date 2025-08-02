import { Injectable } from "@nestjs/common";
import { Repository } from "typeorm";
import { Doctor } from "./doctor.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateDoctorDto } from "./dto/create-doctor.dto";

@Injectable()
export class DoctorService {
  constructor(
    @InjectRepository(Doctor)
    private repo: Repository<Doctor>
  ) {}

  findAll(): Promise<Doctor[]> {
    return this.repo.find();
  }

  create(dto: CreateDoctorDto): Promise<Doctor> {
    const d = this.repo.create(dto);
    return this.repo.save(d);
  }

  findOne(id: number): Promise<Doctor | null> {
    return this.repo.findOneBy({ id });
  }
}
