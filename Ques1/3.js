// Parent class
class Vehicle {
    constructor(brand, speed) {
        this.brand = brand;
        this.speed = speed;
    }

    drive() {
        console.log(`Driving at ${this.speed} km/h`);
    }
}

// Child class
class Car extends Vehicle {
    constructor(brand, speed, fuelType) {
        super(brand, speed);  // Call parent constructor
        this.fuelType = fuelType;
    }

    refuel() {
        console.log(`Refueling ${this.fuelType}`);
    }
}

// Creating an instance
const myCar = new Car("Tesla", 120, "Electric");

// Calling methods
myCar.drive();
myCar.refuel();
