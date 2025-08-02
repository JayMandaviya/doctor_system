import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";
import { Repository, Between } from "typeorm";
import { Appointment } from "./appointment.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { DoctorService } from "../doctor/doctor.service";
import { CreateAppointmentDto } from "./dto/create-appointment.dto";
import { AvailableSlotDto } from "./dto/available-slot.dto";

@Injectable()
export class AppointmentService {
  constructor(
    @InjectRepository(Appointment)
    private repo: Repository<Appointment>,
    private doctorService: DoctorService
  ) {}

  async availableSlots(dto: AvailableSlotDto): Promise<any[]> {
    const from = new Date(dto.from);
    const to = new Date(dto.to);
    // for each doctor, collect slots where there is no overlapping appointment
    const doctors = await this.doctorService.findAll();
    const result = [];
    for (const d of doctors) {
      const appts = await this.repo.find({
        where: {
          doctor: { id: d.id },
          start: Between(from, to),
        },
        order: { start: "ASC" },
      });
      // naive: build free intervals between from-to excluding booked intervals
      let cursor = from;
      const frees = [];
      for (const ap of appts) {
        if (ap.start > cursor) {
          frees.push({ start: cursor, end: ap.start });
        }
        cursor = ap.end > cursor ? ap.end : cursor;
      }
      if (cursor < to) frees.push({ start: cursor, end: to });
      result.push({ doctor: d, freeSlots: frees });
    }
    return result;
  }

  async book(dto: CreateAppointmentDto): Promise<Appointment> {
    const doctor = await this.doctorService.findOne(dto.doctorId);
    if (!doctor) throw new NotFoundException("Doctor not found");

    const start = new Date(dto.start);
    const end = new Date(dto.end);
    if (end <= start) throw new BadRequestException("end must be after start");

    // check overlapping existing appts
    const overlapping = await this.repo.findOne({
      where: {
        doctor: { id: dto.doctorId },
        start: Between(start, end),
      },
    });
    if (overlapping) {
      throw new BadRequestException("Doctor is already booked in that slot");
    }

    const appointment = this.repo.create({
      doctor,
      start,
      end,
      patientName: dto.patientName,
    });
    return this.repo.save(appointment);
  }

  findAll(): Promise<Appointment[]> {
    return this.repo.find({ relations: ["doctor"] });
  }
}
