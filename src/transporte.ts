export enum FuelType {
  Gasolina = "Gasolina",
  Diesel = "Diésel",
  Electrico = "Eléctrico",
}

export interface VehicleInfo {
  brand: string;
  model: string;
  year: number;
  fuelType: FuelType;
}

export abstract class Vehicle {
  public info: VehicleInfo;
  public kilometers: number = 0;

  public constructor(info: VehicleInfo) {
    this.info = info;
  }

  public abstract start(): void;
  public abstract stop(): void;

  public drive(distance: number): void {
    if (distance <= 0) {
      console.log("La distancia debe ser mayor que 0.");
      return;
    }
    this.kilometers += distance;
    console.log(
      `${this.getShortName()} ha conducido ${distance} km. Total recorrido: ${this.kilometers} km.`
    );
  }

  public getInfo(): string {
    return `${this.info.brand} ${this.info.model} (${this.info.year}) - Combustible: ${this.info.fuelType}`;
  }

  public getShortName(): string {
    return `${this.info.brand} ${this.info.model}`;
  }
}

export class Car extends Vehicle {
  public constructor(info: VehicleInfo) {
    super(info);
  }

  public start(): void {
    console.log(`El carro ${this.getShortName()} ha sido encendido.`);
  }

  public stop(): void {
    console.log(`El carro ${this.getShortName()} se ha apagado.`);
  }
}

export class Truck extends Vehicle {
  public constructor(info: VehicleInfo) {
    super(info);
  }

  public start(): void {
    console.log(`El camión ${this.getShortName()} ha sido encendido.`);
  }

  public stop(): void {
    console.log(`El camión ${this.getShortName()} se ha apagado.`);
  }

  public loadCargo(weight: number): void {
    if (weight <= 0) {
      console.log("El peso de la carga debe ser mayor que 0 kg.");
      return;
    }
    console.log(`Se han cargado ${weight} kg en el camión ${this.getShortName()}.`);
  }
}

export async function simulateTrip(
  vehicle: Vehicle,
  distance: number,
  time: number
): Promise<void> {
  console.log(`Iniciando viaje con ${vehicle.getInfo()}...`);
  vehicle.start();
  await new Promise<void>((resolve) => setTimeout(() => resolve(), time));
  vehicle.drive(distance);
  vehicle.stop();
  console.log(
    `El viaje con ${vehicle.getInfo()} ha finalizado después de recorrer ${distance} km.`
  );
}

async function runDemo() {
  const car = new Car({
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    fuelType: FuelType.Gasolina,
  });

  const truck = new Truck({
    brand: "Volvo",
    model: "FH16",
    year: 2019,
    fuelType: FuelType.Diesel,
  });

  truck.loadCargo(1200);
  await simulateTrip(car, 50, 1500);
  await simulateTrip(truck, 120, 2500);
}

if (require.main === module) {
  runDemo().catch((err) => console.error(err));
}
  