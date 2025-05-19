document.addEventListener("DOMContentLoaded", function () {
    const bookDetails = document.querySelector(".book-details");
    const modal = document.querySelector(".modal");
    const content = document.querySelector(".content");
    const bookId = parseInt(new URLSearchParams(window.location.search).get("id"));
    const booksData = JSON.parse(localStorage.getItem('booksData')) || [];
    const usersData = JSON.parse(localStorage.getItem('usersData')) || [];

    const currentUserId = parseInt(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser'));
    const isAdmin = (localStorage.getItem('isAdmin') || sessionStorage.getItem('isAdmin')) === 'true';

    const currentBook = booksData.find(b => b.id === bookId);
    const currentUser = usersData.find(u => u.id === currentUserId);

    if (!currentBook) return;

    document.querySelector(".book-info h1").textContent = currentBook.title;
    document.querySelector(".author").textContent = `by: ${currentBook.author}`;
    document.querySelector(".description").textContent = currentBook.description;
    document.querySelector(".book-image img").src = currentBook.cover;
    document.querySelector(".harry").textContent = currentBook.category;
    document.querySelector(".Illustrator").textContent = `Illustrated by: ${currentBook.illustrator}`;
    document.querySelector(".price").innerHTML = `${currentBook.price} <button class="borrow-btn">borrow</button>`;

    const borrowBtn = document.querySelector(".borrow-btn");
    const favBtn = document.querySelector(".fav-btn");

    favBtn.innerHTML = currentBook.available ? "Available" : "Unavailable";

    const myBooksLink = document.getElementById("myBooksLink");
    const addBookLink = document.getElementById("addBookLink");
    const logoutLink = document.getElementById("logoutLink");
    const loginLink = document.getElementById("loginLink");
    const signupLink = document.getElementById("signupLink");
    const authButtons = document.getElementById("authButtons");

    if (myBooksLink) myBooksLink.classList.add("hidden");
    if (addBookLink) addBookLink.classList.add("hidden");
    if (logoutLink) logoutLink.classList.add("hidden");

    const isLoggedIn = localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser");

    if (isLoggedIn) {
        if (loginLink) {
            loginLink.textContent = "Logout";
            loginLink.href = "#";

            loginLink.addEventListener("click", function (e) {
                e.preventDefault();
                localStorage.removeItem("currentUser");
                localStorage.removeItem("isAdmin");
                localStorage.removeItem("isLogged");

                sessionStorage.removeItem("currentUser");
                sessionStorage.removeItem("isAdmin");
                sessionStorage.removeItem("isLogged");

                window.location.href = "index.html";
            });
        }

        if (isAdmin) {
            if (signupLink) {
                signupLink.textContent = "Add Book";
                signupLink.href = "addBook.html";
            }
        } else {
            if (signupLink) {
                signupLink.textContent = "My Books";
                signupLink.href = "myBooks.html";
            }
        }

        if (authButtons) authButtons.style.display = "none";
    } else {
        if (loginLink) {
            loginLink.textContent = "Login";
            loginLink.href = "login.html";
        }

        if (signupLink) {
            signupLink.textContent = "Sign Up";
            signupLink.href = "signup.html";
        }
    }

    if (!currentUserId || isAdmin) {
        borrowBtn.style.display = "none";
        return;
    }

    const isAlreadyBorrowed = currentUser.borrowedBooks?.includes(bookId);
    if (!currentBook.available || isAlreadyBorrowed) {
        borrowBtn.style.display = "none";
        return;
    }

    borrowBtn.addEventListener("click", function () {
        modal.style.display = "block";
        content.style.filter = "blur(1.5px)";

        const confirmBtn = modal.querySelector(".borrow");
        const cancelBtn = modal.querySelector(".cancel");

        confirmBtn.onclick = function () {
            if (!currentUser.borrowedBooks) currentUser.borrowedBooks = [];

            currentUser.borrowedBooks.push(bookId);
            currentBook.available = false;

            localStorage.setItem('booksData', JSON.stringify(booksData));
            localStorage.setItem('usersData', JSON.stringify(usersData));

            favBtn.innerHTML = "Unavailable";
            borrowBtn.style.display = "none";
            modal.style.display = "none";
            content.style.filter = "none";
        };

        cancelBtn.onclick = function () {
            modal.style.display = "none";
            content.style.filter = "none";
        };
    });

});
