console.log(" Part 1: Arrays ");

const shelf = ["Wings of Fire", "The Alchemist", "Let Us C"];
console.log("Initial shelf:", shelf);
console.log("Length:", shelf.length);
console.log("First title:", shelf[0]);
console.log("Last title:", shelf[shelf.length - 1]);

shelf.push("Clean Code");
shelf.unshift("Godan");
console.log("After push and unshift:", shelf);

const removedLast = shelf.pop();
const removedFirst = shelf.shift();
console.log("Removed last:", removedLast);
console.log("Removed first:", removedFirst);
console.log("After pop and shift:", shelf);

shelf.splice(1, 1, "Malgudi Days");
console.log("After splice:", shelf);
console.log('Index of "Let Us C":', shelf.indexOf("Let Us C"));
console.log('Includes "Godan":', shelf.includes("Godan"));

const firstTwoTitles = shelf.slice(0, 2);
console.log("First two titles:", firstTwoTitles);
console.log("Shelf after slice:", shelf);

const sortedShelf = [...shelf].sort();
console.log("Sorted copy:", sortedShelf);
console.log("Is shelf an array:", Array.isArray(shelf));

shelf.forEach((title) => console.log("Title:", title));


console.log(" Part 2: Objects ");

const book = {
  id: 101,
  title: "Wings of Fire",
  author: "A. P. J. Abdul Kalam",
  price: 350,
  copies: 4,
  publisher: {
    name: "Universities Press",
    city: "Hyderabad",
  },
  tags: ["biography", "science"],
  
  describe() {
    return `${this.title} by ${this.author}`;
  },
};

console.log("Title:", book.title);
console.log("Author:", book["author"]);
console.log("Publisher city:", book.publisher.city);
console.log("Second tag:", book.tags[1]);
console.log("Description:", book.describe());

book.price = 380;
book.isbn = "978-81-7223-498-9";
console.log("ISBN:", book.isbn);
delete book.isbn;
console.log('"isbn" in book:', "isbn" in book);
console.log('"price" in book:', "price" in book);

console.log("Book keys:", Object.keys(book));
console.log("Publisher values:", Object.values(book.publisher));
console.log("Publisher entries:", Object.entries(book.publisher));

const { title, price } = book;
console.log("Destructured title:", title);
console.log("Destructured price:", price);

const discountedBook = { ...book, price: 400 };
console.log("Original price:", book.price);
console.log("Copied book price:", discountedBook.price);


console.log(" Part 3: Functions ");


function formatPrice(amount) {
  return `Rs ${amount}`;
}


const calculateLateFee = function (daysLate, ratePerDay = 2) {
  return daysLate * ratePerDay;
};


const createBook = function (id, title, author, category, price, copies, rating) {
  return { id, title, author, category, price, copies, rating };
};

console.log("formatPrice(350):", formatPrice(350));
console.log("calculateLateFee(5):", calculateLateFee(5));
console.log("calculateLateFee(5, 3):", calculateLateFee(5, 3));
console.log(
  "Created book:",
  createBook(107, "Ikigai", "Hector Garcia", "Self-help", 399, 6, 4.3),
);


console.log(" Part 4: Arrays of objects ");

const library = [
  createBook(101, "Wings of Fire", "A. P. J. Abdul Kalam", "Autobiography", 350, 4, 4.8),
  createBook(102, "The Alchemist", "Paulo Coelho", "Fiction", 299, 2, 4.5),
  createBook(103, "Let Us C", "Yashavant Kanetkar", "Programming", 450, 5, 4.2),
  createBook(104, "Clean Code", "Robert C. Martin", "Programming", 899, 0, 4.7),
  createBook(105, "Godan", "Munshi Premchand", "Fiction", 220, 3, 4.6),
  createBook(106, "Malgudi Days", "R. K. Narayan", "Fiction", 275, 1, 4.4),
];


const getTitle = (bookItem) => bookItem.title;

const isUnder300 = (bookItem) => bookItem.price < 300;

const isId104 = (bookItem) => bookItem.id === 104;

const isId105 = (bookItem) => bookItem.id === 105;

const isOutOfStock = (bookItem) => bookItem.copies === 0;

const hasRatingAbove4 = (bookItem) => bookItem.rating > 4;

console.log("All titles:", library.map(getTitle));
console.log("Titles priced below Rs 300:", library.filter(isUnder300).map(getTitle));
console.log("Title with id 104:", library.find(isId104).title);
console.log("Index of id 105:", library.findIndex(isId105));
console.log("Any book out of stock:", library.some(isOutOfStock));
console.log("Every book rated above 4:", library.every(hasRatingAbove4));


console.log(" Part 5: LibraTrack mini project ");


const addBook = (lib, newBook) => [...lib, newBook];


const removeBook = (lib, id) =>
  lib.filter(
    
    (bookItem) => bookItem.id !== id,
  );


const isAvailable = (bookItem) => bookItem.copies > 0;


const borrowBook = (lib, id) => {
  const foundBook = lib.find(
    
    (bookItem) => bookItem.id === id,
  );
  if (foundBook === undefined) {
    return "Book not found";
  }
  if (!isAvailable(foundBook)) {
    return `Sorry, ${foundBook.title} is out of stock`;
  }

  foundBook.copies -= 1;
  return `Borrowed: ${foundBook.title} (${foundBook.copies} copies left)`;
};


const searchByAuthor = (lib, text) =>
  lib
    .filter(
      
      (bookItem) => bookItem.author.toLowerCase().includes(text.toLowerCase()),
    )
    .map(getTitle);


const printReport = (lib) => {
  console.log("ID - Title - Price - Copies - Status");
  
  lib.forEach((bookItem) => {
    const status = isAvailable(bookItem) ? "In stock" : "Out of stock";
    console.log(
      `${bookItem.id} - ${bookItem.title} - ${formatPrice(bookItem.price)} - ${bookItem.copies} - ${status}`,
    );
  });
};

console.log(borrowBook(library, 101));
console.log(borrowBook(library, 104));
console.log(borrowBook(library, 999));

const updated = addBook(
  library,
  createBook(107, "Ikigai", "Hector Garcia", "Self-help", 399, 6, 4.3),
);
console.log("Original library length:", library.length);
console.log("Updated library length:", updated.length);

const trimmed = removeBook(updated, 102);
console.log("Trimmed library length:", trimmed.length);
console.log('Books by authors matching "kalam":', searchByAuthor(library, "kalam"));
printReport(trimmed);