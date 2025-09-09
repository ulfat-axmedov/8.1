"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CarsService = void 0;
const common_1 = require("@nestjs/common");
let CarsService = class CarsService {
    cars = [];
    idSeq = 1;
    create(dto) {
        const car = { id: this.idSeq++, ...dto };
        this.cars.push(car);
        return car;
    }
    findAll() {
        return this.cars;
    }
    findOne(id) {
        const car = this.cars.find((c) => c.id === id);
        if (!car)
            throw new common_1.NotFoundException('Car not found');
        return car;
    }
    update(id, dto) {
        const idx = this.cars.findIndex((c) => c.id === id);
        if (idx === -1)
            throw new common_1.NotFoundException('Car not found');
        this.cars[idx] = { ...this.cars[idx], ...dto };
        return this.cars[idx];
    }
    remove(id) {
        const idx = this.cars.findIndex((c) => c.id === id);
        if (idx === -1)
            throw new common_1.NotFoundException('Car not found');
        this.cars.splice(idx, 1);
    }
};
exports.CarsService = CarsService;
exports.CarsService = CarsService = __decorate([
    (0, common_1.Injectable)()
], CarsService);
//# sourceMappingURL=cars.service.js.map