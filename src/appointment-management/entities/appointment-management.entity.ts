import { PatientManagement } from 'src/patient-management/entities/patient-management.entity';
import { StaffManagement } from 'src/staff-management/entities/staff-management.entity';
import {
  BaseEntity,
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('appointment_management')
export class AppointmentManagement extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid' })
  patientId: string;

  @ManyToOne(() => PatientManagement, { nullable: false })
  @JoinColumn({ name: 'patientId' })
  patient: PatientManagement;

  @Column({ type: 'uuid' })
  staffId: string;

  @ManyToOne(() => StaffManagement, { nullable: false })
  @JoinColumn({ name: 'staffId' })
  staff: StaffManagement;

  @Column()
  appointmentDate: Date;

  @Column()
  purpose: string;

  @Column({ default: 'scheduled' })
  status: string;
}
