const dialogue = document.querySelector("#form-dialogue");
const addBookBtn = document.querySelector(".add-book-btn");
const closeDialogue = document.querySelector(".close-dialogue");
const libraryDisplay = document.querySelector(".library-container");
const bookContainer = document.querySelector(".book-container");
const bookForm = document.querySelector("#add-book-form");

const myLibrary = [];

function Book(author, title, pages) {
  // the constructor...
  if (!new.target) {
    throw new Error("Use new keyword to contrust object");
  }
  this.author = author;
  this.title = title;
  this.pages = pages;
  this.read = false;

}

function addBookToLibrary(author, title, pages) {
  // take params, create a book then store it in the array
  const newBook = new Book(author, title, pages);
  newBook.id = crypto.randomUUID();
  myLibrary.push(newBook);
  return newBook;
}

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

addBookToLibrary("Katu", "The Hidden Things", 150);
addBookToLibrary("Katu", "The Hidden Things", 150);
addBookToLibrary("Katu", "The Hidden Things", 150);

function renderBook(book) {
  let bookCard = document.createElement("div");
  bookCard.setAttribute("class", "book-div");
  bookCard.dataset.id = book.id;

  let bookStatus = book.read ? "Read" : "Not Read";

  bookCard.innerHTML = `
    <img src="./assets/images/sincerely-media-nGrfKmtwv24-unsplash.jpg" />
    <div class="book-card-content">
        <h3> <strong>Book Title: </strong> ${book.title} </h3>
        <div class="author-and-page" > 
            <p> <strong>Author: </strong> ${book.author} </p>
            <p>${book.pages} pages</p>
        </div>
        <p> Reading Status: <span class="book-status">${bookStatus}</span></p>
        <div class="div-btns">
            <button class="mark-as-read" ${book.read ? "disabled" : ""}>Mark As Read</button>
            <button class="delete-btn">Delete</button>
        </div>
    </div>
    `;


//   bookCard.querySelector(".book-title").textContent = book.title;
//   bookCard.querySelector(".book-author").textContent = book.author;
//   bookCard.querySelector(".book-pages").textContent = book.pages;
//   bookCard.querySelector(".book-status").textContent =
//     book.read ? "Read" : "Not Read";
  bookContainer.appendChild(bookCard);
  libraryDisplay.style.display = "";
  dialogue.style.display = "none";
}

bookForm.addEventListener("submit", (e) => {
  e.preventDefault();

  let author = document.querySelector("#author").value;
  let title = document.querySelector("#title").value;
  let pages = document.querySelector("#no-of-pages").value;

  const book = addBookToLibrary(author, title, pages);
  renderBook(book);
  bookForm.reset();
});

console.log(myLibrary);


myLibrary.forEach(renderBook)

libraryDisplay.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;

  const bookCard = button.closest(".book-div");
  if (!bookCard) return;

  const bookIndex = myLibrary.findIndex(
    (book) => book.id === bookCard.dataset.id
  );
  if (bookIndex === -1) return;

  if (button.classList.contains("delete-btn")) {
    myLibrary.splice(bookIndex, 1);
    bookCard.remove();

    if (myLibrary.length === 0) {
      libraryDisplay.style.display = "none";
    }
  } else if (button.classList.contains("mark-as-read")) {
    myLibrary[bookIndex].read = true;
    bookCard.querySelector(".book-status").textContent = "Read";
    button.disabled = true;
  }
});

if (myLibrary.length <= 0) {
  libraryDisplay.style.display = "none";
}
