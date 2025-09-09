import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class CreateCarDto {
    @IsString()
    make: string;

    @IsString()
    model: string;

    @IsInt()
    @Min(1886)
    year: number;

    @IsOptional()
    @IsString()
    color?: string;
}
