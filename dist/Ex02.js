class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    display() {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`);
    }
}
let students = [];
students.push(new Student(1, 18, "abc"));
students.push(new Student(2, 19, "bcd"));
students.forEach((student) => {
    student.display();
});
export {};
