class aangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
  
    public getWidth(): number {
        return this.width;
    }

    public setWidth(width: number): void {
        this.width = width;
    }

    public getHeight(): number {
        return this.height;
    }

    public setHeight(height: number): void {
        this.height = height;
    }

    public getArea(): number {
        return this.width * this.height;
    }

    public getPerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const a = new aangle(5, 3);

console.log(`crong: ${a.getWidth()}`);
console.log(`cdai: ${a.getHeight()}`);
console.log(`cvi: ${a.getPerimeter()}`);
console.log(`S: ${a.getArea()}`);

a.setWidth(10);
a.setHeight(6);

console.log(`Crong: ${a.getWidth()}`);
console.log(`Cdai: ${a.getHeight()}`);
console.log(`Chvi: ${a.getPerimeter()}`);
console.log(`S: ${a.getArea()}`);
