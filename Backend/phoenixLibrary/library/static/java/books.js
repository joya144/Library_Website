const books = document.querySelector('.books');
const modal = document.querySelector('.modal');

function showBooks(category) {
    let filterData;
    if (category) {
        books.innerHTML = '';
        fetch(`/books/${category}/`)
            .then(res => res.json())
            .then(data => {
                filterData = data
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
                    <a href="/books/bookDetails/${id}/">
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
                            <button class="edit"><a href="/books/editBook/${id}">Edit</a></button>
                            <button class="delete" data-id='${id}'>Delete</button>
                        </div> 
                    `;
                    }
                    books.appendChild(bookItem);
                });
            }
            )
    }
    else
        window.location.reload()
}

function searchBook() {
    const params = new URLSearchParams(window.location.search);
    const value = params.get('value');
    if (value)
        window.history.replaceState({}, document.title, window.location.pathname);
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

function getCookie(name) {
    let cookieValue = null;
    if (document.cookie && document.cookie !== '') {
        const cookies = document.cookie.split(';');
        for (let cookie of cookies) {
            cookie = cookie.trim();

            if (cookie.startsWith(name + '=')) {
                cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                break;
            }
        }
    }
    return cookieValue;
}

function deleteBook(id) {
    fetch(`/books/${id}`, {
        method: 'DELETE',
        headers: {
            'X-CSRFToken': getCookie('csrftoken'),
            'Content-Type': 'application/json'
        }
    })
        .then(res => res.json())
        .then(data => {
            if (data.success)
                alert('Book deleted!');
            else
                alert('Error: ' + (data.error || 'Could not delete book'));
            showBooks();
        })
        .catch(err => alert('Fetch error: ' + err.message));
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

const navLinks = document.querySelectorAll("nav .links li");

function hideLinks(linkTexts) {
    navLinks.forEach(link => {
        const text = link.textContent.trim();
        console.log(text);
        if (linkTexts.includes(text))
            link.classList.add('hidden');

        else
            link.classList.remove('hidden');
    });
}

function adjustNav() {
    const isLoggedIn = document.body.dataset.loggedIn === "true";
    const isAdmin = document.body.dataset.isAdmin === "true";

    if (isLoggedIn) {
        if (isAdmin) {
            hideLinks(["My Books", "Login", "SignUp"]);

            // Show admin-only elements
            document.querySelectorAll('.admin-only').forEach(el => {
                el.style.display = 'flex';
            });

            // Optional: Add delete logic if books container exists
            books.addEventListener('click', function (e) {
                if (e.target.classList.contains('delete')) {
                    const id = e.target.getAttribute('data-id');
                    showModal(id);
                }
            });

        } else {
            hideLinks(["Add Book", "Login", "SignUp"]);
        }
    } else {
        hideLinks(["My Books", "Add Book", "Logout"]);
    }
}

adjustNav();