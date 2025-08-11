class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    display() {
        console.log(`Ten: ${this.name}
            Nam: ${this.year} 
            Hang: ${this.company}`);
    }
}
const vehicle1 = new Vehicle("a", 123, "Toyota");
vehicle1.display();
export {};
