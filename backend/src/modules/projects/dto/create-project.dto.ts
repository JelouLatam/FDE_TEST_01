import { IsString, IsNotEmpty, IsOptional, IsEnum, IsUUID } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger'; 

export class CreateProjectDto {
  @ApiProperty({ example: 'Redesign Website' })
  @IsString()
  @IsNotEmpty()
  name: string; 

  @ApiProperty({ example: 'Complete overhaul of UX' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: '123e4567-e89b-12d3-a456-426614174000' })
  @IsUUID()
  @IsNotEmpty()
  clientId: string;

  @ApiProperty({ enum: ['ACTIVE', 'COMPLETED', 'ON_HOLD'], example: 'ACTIVE', required: false })
  @IsEnum(['ACTIVE', 'COMPLETED', 'ON_HOLD'])
  @IsOptional()
  status?: 'ACTIVE' | 'COMPLETED' | 'ON_HOLD';
}
