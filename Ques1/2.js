class Book {
    constructor(title, author, price) {
        this.title = title;
        this.author = author;
        this.price = price;
    }
}

// Creating an instance
const book1 = new Book("Atomic Habits", "James Clear", 499);

// Logging all properties
console.log("Title:", book1.title);
console.log("Author:", book1.author);
console.log("Price:", book1.price);
