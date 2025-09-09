import { CarsService } from './cars.service';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
export declare class CarsController {
    private readonly carsService;
    constructor(carsService: CarsService);
    create(dto: CreateCarDto): import("./entities/car.entity").Car;
    findAll(): import("./entities/car.entity").Car[];
    findOne(id: number): import("./entities/car.entity").Car;
    update(id: number, dto: UpdateCarDto): import("./entities/car.entity").Car;
    remove(id: number): {
        message: string;
    };
}
