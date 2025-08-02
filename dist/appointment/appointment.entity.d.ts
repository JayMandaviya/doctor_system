import { Doctor } from '../doctor/doctor.entity';
export declare class Appointment {
    id: number;
    doctor: Doctor;
    start: Date;
    end: Date;
    patientName: string;
}
