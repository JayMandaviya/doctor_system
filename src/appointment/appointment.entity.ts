import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Doctor } from '../doctor/doctor.entity';

@Entity()
export class Appointment {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => Doctor)
  doctor!: Doctor;

  @Column('timestamp')
  start!: Date;

  @Column('timestamp')
  end!: Date;

  @Column()
  patientName!: string;
}
