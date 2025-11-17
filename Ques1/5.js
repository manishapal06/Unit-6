// Interface
interface Printable {
    print(): void;
}

// Class implementing Printable
class Document implements Printable {
    print(): void {
        console.log("Printing Document...");
    }
}

// Another class implementing Printable
class Photo implements Printable {
    print(): void {
        console.log("Printing Photo...");
    }
}

// Creating instances
const doc = new Document();
const pic = new Photo();

// Calling print()
doc.print();
pic.print();

// Storing in Printable array
const items: Printable[] = [doc, pic];

// Optional: Loop through array and call print()
items.forEach(item => item.print());
