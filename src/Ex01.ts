class Vehicle {
    name: string;
    year: number;
    company: string;
    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    display(): void {
        console.log(`Ten: ${this.name}
            Nam: ${this.year} 
            Hang: ${this.company}`);
  }
}
const vehicle1 = new Vehicle("a", 123, "bcd");
vehicle1.display();
