const dialogue = document.querySelector("#form-dialogue");
const addBookBtn = document.querySelector(".add-book-btn");
const closeDialogue = document.querySelector(".close-dialogue");

const myLibrary = [];

function Book(author, title, noOfPages) {
  // the constructor...
  if (!new.target) {
    throw new Error("Use new keyword to contrust object");
  }
  this.author = author;
  this.title = title;
  this.noOfPages = noOfPages;
  this.read = true;

  function isRead() {
    this.read = !read;
  }
}

function addBookToLibrary() {
  // take params, create a book then store it in the array
  const newBook = new Book("Katu", "The Hidden Things", 200);
  newBook.id = crypto.randomUUID();
  myLibrary.push(newBook);
}

addBookToLibrary();
addBookToLibrary();

addBookBtn.addEventListener("click", () => {
  dialogue.style.display = "block";
});

closeDialogue.addEventListener("click", () => {
  dialogue.style.display = "none";
});

document.addEventListener("click", (e) => {
  if (
    dialogue.style.display === "block" &&
    e.target !== addBookBtn &&
    !dialogue.contains(e.target)
  ) {
    dialogue.style.display = "none";
  }
});

console.log(myLibrary);
