import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { Car } from './entities/car.entity';
export declare class CarsService {
    private cars;
    private idSeq;
    create(dto: CreateCarDto): Car;
    findAll(): Car[];
    findOne(id: number): Car;
    update(id: number, dto: UpdateCarDto): Car;
    remove(id: number): void;
}
