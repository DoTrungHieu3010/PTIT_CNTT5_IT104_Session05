class Vehicle {
    public name: string;      
    protected year: number;     
    private company: string;   
    public readonly id: number; 

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    public printInfo(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Year: ${this.year}`);
        console.log(`Company: ${this.company}`);
    }
}
const ts = new Vehicle(1, "abc", 2025, "bcd");
ts.printInfo();
console.log(ts.name);

