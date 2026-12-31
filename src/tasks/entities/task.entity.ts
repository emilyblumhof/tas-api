import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export class Task {
  @ApiProperty({ description: 'Server-generated UUID' })
  id: string;

  @ApiProperty({ description: 'Title of the task' })
  title: string;

  @ApiPropertyOptional({ description: 'Extra details' })
  description?: string;

  @ApiProperty({ enum: TaskStatus, description: 'Progress of the task' })
  status: TaskStatus;

  @ApiProperty({ description: 'ISO date the task was created' })
  createdAt: string;

  @ApiProperty({ description: 'ISO date of the last change' })
  updatedAt: string;
}