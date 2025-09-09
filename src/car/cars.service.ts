import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { Car } from './entities/car.entity';

@Injectable()
export class CarsService {
    private cars: Car[] = [];
    private idSeq = 1;

    create(dto: CreateCarDto): Car {
        const car: Car = { id: this.idSeq++, ...dto };
        this.cars.push(car);
        return car;
    }

    findAll(): Car[] {
        return this.cars;
    }

    findOne(id: number): Car {
        const car = this.cars.find((c) => c.id === id);
        if (!car) throw new NotFoundException('Car not found');
        return car;
    }

    update(id: number, dto: UpdateCarDto): Car {
        const idx = this.cars.findIndex((c) => c.id === id);
        if (idx === -1) throw new NotFoundException('Car not found');
        this.cars[idx] = { ...this.cars[idx], ...dto };
        return this.cars[idx];
    }

    remove(id: number): void {
        const idx = this.cars.findIndex((c) => c.id === id);
        if (idx === -1) throw new NotFoundException('Car not found');
        this.cars.splice(idx, 1);
    }
}
