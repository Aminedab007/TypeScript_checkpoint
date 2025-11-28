// src/Car.ts

// "import type" => TypeScript comprend que c'est juste un type, pas une valeur au runtime
import type { Vehicle } from "./Vehicle";

export class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}
