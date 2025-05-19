const books = document.querySelector('.books');
const modal = document.querySelector('.modal');
let data = JSON.parse(localStorage.getItem("booksData"));

if (!data) window.location.href = 'index.html';

function showBooks(category, searchValue) {
    books.innerHTML = '';
    let filterData;
    if (category) {
        filterData = data.filter(book => book.category.toLowerCase() === category.toLowerCase());
    } else if (searchValue) {
        filterData = data.filter(book => book.title.toLowerCase().includes(searchValue.toLowerCase()) ||
            book.author.toLowerCase().includes(searchValue.toLowerCase()));
    } else {
        filterData = data;
    }

    if (filterData.length === 0) {
        const h1 = document.createElement("h1");
        h1.textContent = "No Books Available";
        h1.classList.add("no-books-message");
        books.appendChild(h1);
        return;
    }

    filterData.forEach(book => {
        const { id, cover, title, author } = book;
        const bookItem = document.createElement('div');
        bookItem.classList.add('book');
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
        `;
        
        if ((localStorage.getItem("isAdmin") || sessionStorage.getItem("isAdmin")) === "true") {
            bookItem.innerHTML += `
                <div class="buttons">
                    <button class="edit"><a href="editBook.html?id=${id}">Edit</a></button>
                    <button class="delete" data-id='${id}'>Delete</button>
                </div> 
            `;
        }
        books.appendChild(bookItem);
    });
}

function searchBook() {
    const params = new URLSearchParams(window.location.search);
    const value = params.get('value');
    if (!value) showBooks();
    else showBooks('', value);
}

searchBook();

const categories = document.querySelector('.categories');
categories.addEventListener('click', function (e) {
    if (e.target.nodeName === 'BUTTON') {
        const category = e.target.textContent;
        showBooks(category);
    }
    if (e.target.nodeName === 'I') showBooks();
})

function deleteBook(id) {
    data = data.filter(book => book.id != id);
    localStorage.setItem("booksData", JSON.stringify(data));
    showBooks();
}

function preventClickOutside(e) {
    e.preventDefault();
}

function hideModal() {
    modal.style.display = 'none';
    books.style.filter = 'none';
    document.removeEventListener("click", preventClickOutside);
}

function showModal(id) {
    modal.style.display = 'block';
    books.style.filter = 'blur(1px)';
    document.addEventListener("click", preventClickOutside);
    modal.addEventListener('click', function (e) {
        if (e.target.classList.contains('delete')) {
            hideModal()
            deleteBook(id)
        } else if (e.target.classList.contains('cancel')) {
            hideModal()
        }
    }, { once: true })
}

if (localStorage.getItem("isLogged") || sessionStorage.getItem("isLogged")) {
    const navLinks = document.querySelectorAll("nav .links li");
    if ((localStorage.getItem("isAdmin") || sessionStorage.getItem("isAdmin")) === "true") {
        navLinks.forEach(link => {
            if (link.textContent == "My Books" || link.textContent == "Login" || link.textContent == "SignUp")
                link.classList.add('hidden');
            else
                link.classList.remove('hidden');
        });

        books.addEventListener('click', function (e) {
            if (e.target.classList.contains('delete')) {
                const id = e.target.getAttribute('data-id');
                showModal(id);
            }
        });
    } else {
        navLinks.forEach(link => {
            if (link.textContent == "Add Book" || link.textContent == "Login" || link.textContent == "SignUp")
                link.classList.add('hidden');
            else
                link.classList.remove('hidden');
        });
    }
}