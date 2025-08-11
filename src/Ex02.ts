class Student {
    id: number
    age: number
    email: string

    constructor(id: number, age: number, email: string) {
        this.id = id
        this.age = age
        this.email = email
    }

    display(): void {
        console.log(`ID: ${this.id}, Age: ${this.age}, Email: ${this.email}`)
    }
}
let students: Student[] = [];
students.push(new Student(1, 18, "abc"))
students.push(new Student(2, 19, "bcd"))
students.forEach((student) => {
    student.display()
})
