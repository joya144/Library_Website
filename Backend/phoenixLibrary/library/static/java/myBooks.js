const books = document.querySelector(".books");
const modal = document.querySelector(".modal");
const currentUserId = Number(localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser"));
const allUsers = JSON.parse(localStorage.getItem("usersData"));
let userBooks = [];

let data = JSON.parse(localStorage.getItem("booksData"));
if (!data) window.location.href = "index.html";

function noBooks() {
  const h1 = document.createElement("h1");
  h1.textContent = "No Borrowed Books";
  h1.classList.add("no-books-message");
  books.appendChild(h1);
}

if (!currentUserId || !allUsers) {
  window.location.href = "index.html";
}

const currentUser = allUsers.find((user) => user.id === currentUserId);

if (!currentUser) {
  window.location.href = "index.html";
}

userBooks = [...currentUser.borrowedBooks];
showBooks();

function showBooks() {
  books.innerHTML = "";
  const filteredData = data.filter((book) => userBooks.includes(book.id));

  if (filteredData.length === 0) {
    noBooks();
    return;
  }

  filteredData.forEach((book) => {
    const { id, cover, title, author } = book;
    const bookItem = document.createElement("div");
    bookItem.classList.add("book");
    bookItem.innerHTML = `
      <a href="bookDetails.html?id=${id}">
        <img src="${cover}" alt="book cover">
        <div class="description">${title}</div>
        <div class="more">
          <div class="rating">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>
          <div class="author">by <u>${author}</u></div>
        </div>
      </a>
      <button class="return" data-id='${id}'>Return</button>`;
    books.appendChild(bookItem);
  });
}

function returnBook(id) {
  userBooks = userBooks.filter((bookId) => bookId != id);
  currentUser.borrowedBooks = userBooks;
  localStorage.setItem("usersData", JSON.stringify(allUsers));
  data.forEach((book) => {
    if (book.id == id) book.available = true;
  });
  localStorage.setItem("booksData", JSON.stringify(data));
  showBooks();
}

function preventClickOutside(e) {
  e.preventDefault();
}

function hideModal() {
  modal.style.display = "none";
  books.style.filter = "none";
  document.removeEventListener("click", preventClickOutside);
}

function showModal(id) {
  modal.style.display = "block";
  books.style.filter = "blur(1px)";
  document.addEventListener("click", preventClickOutside);
  modal.addEventListener(
    "click",
    function (e) {
      if (e.target.classList.contains("return")) {
        hideModal();
        returnBook(id);
      } else if (e.target.classList.contains("cancel")) {
        hideModal();
      }
    },
    { once: true }
  );
}

books.addEventListener("click", function (e) {
  if (e.target.classList.contains("return")) {
    const id = e.target.getAttribute("data-id");
    showModal(id);
  }
});