document.addEventListener('DOMContentLoaded', function() {

    const isLogged = localStorage.getItem('isLogged') || sessionStorage.getItem('isLogged');
    const isAdmin = (localStorage.getItem('isAdmin') || sessionStorage.getItem('isAdmin')) === 'true';

    if (!isLogged || !isAdmin) {
        alert('You must be logged in as an admin to add books.');
        window.location.href = 'index.html';
        return;
    }

    const bookForm = document.querySelector('form');
    const coverInput = document.querySelector('#cover-image');
    const currentBooks = JSON.parse(localStorage.getItem('booksData')) || [];
    let coverBase64 = '';

    coverInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                coverBase64 = e.target.result;
                document.querySelector('.upload-box img').src = coverBase64;
            };
            reader.readAsDataURL(file);
        }
    });

    bookForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const title = document.getElementById('title').value.trim();
        const author = document.getElementById('author').value.trim();
        const price = document.getElementById('price').value.trim();
        const category = document.getElementById('category').value.trim();
        const info = document.getElementById('info').value.trim();

        if (!title || !author || !price || !category || !info || !coverBase64) {
            alert('Please fill all fields including the cover image!');
            return;
        }

        const newBook = {
            id: generateBookId(),
            cover: coverBase64,
            title: title,
            author: author,
            price: price,
            category: category,
            description: info,
            available: true,
            illustrator: ''
        };
        currentBooks.push(newBook);
        localStorage.setItem('booksData', JSON.stringify(currentBooks));

        window.location.href = 'books.html';
    });

    function generateBookId() {
        return currentBooks.length > 0 ? Math.max(...currentBooks.map(b => b.id)) + 1 : 1;
    }
});