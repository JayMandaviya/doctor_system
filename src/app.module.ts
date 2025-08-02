import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { DoctorModule } from "./doctor/doctor.module";
import { AppointmentModule } from "./appointment/appointment.module";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres", // ✅ REQUIRED
      host: "localhost",
      port: 3306,
      username: "postgres",
      password: "root",
      database: "appointments",
      entities: [__dirname + "/../**/*.entity{.ts,.js}"],
      synchronize: true,
    }),
    DoctorModule,
    AppointmentModule,
  ],
})
export class AppModule {}
