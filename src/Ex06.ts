class Book {
    private title: string;
    private author: string;

    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;
    }

    public getInfo(): string {
        return `"${this.title}" - ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    public addBook(book: Book): void {
        this.books.push(book);
    }

    public showBooks(): void {
        if (this.books.length === 0) {
        console.log("The library is empty.");
        return;
    }
    this.books.forEach((book, index) => {
    console.log(`${index + 1}. ${book.getInfo()}`);
    });
  }
}

const book1 = new Book("abc", "abc");
const book2 = new Book("bcd", "fds");
const book3 = new Book("adg", "ads");
const book4 = new Book("nfb", "vcx");
const book5 = new Book("rtr", "hgh");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.showBooks();
