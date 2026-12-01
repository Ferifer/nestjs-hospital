import { ApiProperty } from '@nestjs/swagger';
import { IsDate, IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class CreateAppointmentManagementDto {
  @ApiProperty({ description: 'ID of the patient', format: 'uuid' })
  @IsUUID()
  @IsNotEmpty()
  patientId: string;

  @ApiProperty({ description: 'ID of the staff member', format: 'uuid' })
  @IsUUID()
  @IsNotEmpty()
  staffId: string;

  @ApiProperty({
    description: 'Date and time of the appointment',
    type: String,
    format: 'date-time',
  })
  @IsDate()
  @IsNotEmpty()
  appointmentDate: Date;

  @ApiProperty({ description: 'Purpose of the visit' })
  @IsString()
  @IsNotEmpty()
  purpose: string;

  @ApiProperty({
    description: 'Status of the appointment',
    default: 'scheduled',
  })
  @IsString()
  @IsNotEmpty()
  status: string;
}
