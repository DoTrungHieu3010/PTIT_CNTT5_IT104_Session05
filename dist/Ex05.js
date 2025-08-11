class aangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        this.width = width;
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        this.height = height;
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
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
export {};
