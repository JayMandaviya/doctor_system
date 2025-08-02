"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("typeorm");
const appointment_entity_1 = require("./appointment.entity");
const typeorm_2 = require("@nestjs/typeorm");
const doctor_service_1 = require("../doctor/doctor.service");
let AppointmentService = class AppointmentService {
    constructor(repo, doctorService) {
        this.repo = repo;
        this.doctorService = doctorService;
    }
    async availableSlots(dto) {
        const from = new Date(dto.from);
        const to = new Date(dto.to);
        const doctors = await this.doctorService.findAll();
        const result = [];
        for (const d of doctors) {
            const appts = await this.repo.find({
                where: {
                    doctor: { id: d.id },
                    start: (0, typeorm_1.Between)(from, to),
                },
                order: { start: "ASC" },
            });
            let cursor = from;
            const frees = [];
            for (const ap of appts) {
                if (ap.start > cursor) {
                    frees.push({ start: cursor, end: ap.start });
                }
                cursor = ap.end > cursor ? ap.end : cursor;
            }
            if (cursor < to)
                frees.push({ start: cursor, end: to });
            result.push({ doctor: d, freeSlots: frees });
        }
        return result;
    }
    async book(dto) {
        const doctor = await this.doctorService.findOne(dto.doctorId);
        if (!doctor)
            throw new common_1.NotFoundException("Doctor not found");
        const start = new Date(dto.start);
        const end = new Date(dto.end);
        if (end <= start)
            throw new common_1.BadRequestException("end must be after start");
        const overlapping = await this.repo.findOne({
            where: {
                doctor: { id: dto.doctorId },
                start: (0, typeorm_1.Between)(start, end),
            },
        });
        if (overlapping) {
            throw new common_1.BadRequestException("Doctor is already booked in that slot");
        }
        const appointment = this.repo.create({
            doctor,
            start,
            end,
            patientName: dto.patientName,
        });
        return this.repo.save(appointment);
    }
    findAll() {
        return this.repo.find({ relations: ["doctor"] });
    }
};
AppointmentService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_2.InjectRepository)(appointment_entity_1.Appointment)),
    __metadata("design:paramtypes", [typeorm_1.Repository,
        doctor_service_1.DoctorService])
], AppointmentService);
exports.AppointmentService = AppointmentService;
//# sourceMappingURL=appointment.service.js.map