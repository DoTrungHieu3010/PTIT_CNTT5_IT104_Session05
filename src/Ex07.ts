class Book {
    private id: number;
    private title: string;
    private author: string;

    constructor(id: number, title: string, author: string) {
        this.id = id;
        this.title = title;
        this.author = author;
    }

    public getId(): number {
        return this.id;
    }

    public updateInfo(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }

    public getInfo(): string {
        return `ID: ${this.id} | "${this.title}" - ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public showBooks(): void {
        console.log("Books in the library:");
        if (this.books.length === 0) {
        console.log("The library is empty.");
        return;
        }
        this.books.forEach((book, index) => {
        console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }

    public updateBookById(id: number, newTitle: string, newAuthor: string): void {
    const book = this.books.find(b => b.getId() === id);
    if (book) {
        book.updateInfo(newTitle, newAuthor);
        console.log(`Book with ID ${id} has been updated.`);
    } else {
        console.log(`Book with ID ${id} not found.`);
    }
  }
}

const book1 = new Book(1, "Harry Potter", "J.K. Rowling");
const book2 = new Book(2, "The Hobbit", "J.R.R. Tolkien");
const book3 = new Book(3, "1984", "George Orwell");
const book4 = new Book(4, "To Kill a Mockingbird", "Harper Lee");
const book5 = new Book(5, "Pride and Prejudice", "Jane Austen");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
console.log("=== Original List ===");
library.showBooks();
library.updateBookById(3, "Nineteen Eighty-Four", "George Orwell");
console.log("\n=== Updated List ===");
library.showBooks();
