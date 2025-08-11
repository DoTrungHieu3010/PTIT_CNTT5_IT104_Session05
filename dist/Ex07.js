class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    updateInfo(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id} | "${this.title}" - ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        console.log("Books in the library:");
        if (this.books.length === 0) {
            console.log("The library is empty.");
            return;
        }
        this.books.forEach((book, index) => {
            console.log(`${index + 1}. ${book.getInfo()}`);
        });
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(newTitle, newAuthor);
            console.log(`Book with ID ${id} has been updated.`);
        }
        else {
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
export {};
