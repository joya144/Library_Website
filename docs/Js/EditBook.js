document.addEventListener('DOMContentLoaded', function() {
    
    const isLogged = localStorage.getItem('isLogged') || sessionStorage.getItem('isLogged');
    const isAdmin = (localStorage.getItem('isAdmin') || sessionStorage.getItem('isAdmin')) === 'true';

    if (!isLogged || !isAdmin) {
        alert('You must be logged in as an admin to edit books.');
        window.location.href = 'index.html';
        return;
    }

    const urlParams = new URLSearchParams(window.location.search);
    const bookId = parseInt(urlParams.get('id'));
    
    const books = JSON.parse(localStorage.getItem('booksData')) || [];
    
    const bookToEdit = books.find(book => book.id === bookId);
    
    if (!bookToEdit) {
        alert('The book is not available');
        window.location.href = 'books.html';
        return;
    }
    
    document.getElementById('title').value = bookToEdit.title;
    document.getElementById('author').value = bookToEdit.author;
    document.getElementById('price').value = bookToEdit.price;
    document.getElementById('category').value = bookToEdit.category;
    document.getElementById('info').value = bookToEdit.description;
    document.querySelector('.current-cover').src = bookToEdit.cover;
    
    const editForm = document.querySelector('form');
    editForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const updatedBook = {
            id: bookId,
            cover: bookToEdit.cover,
            title: document.getElementById('title').value,
            author: document.getElementById('author').value,
            illustrator: bookToEdit.illustrator || '',
            category: document.getElementById('category').value,
            price: document.getElementById('price').value,
            description: document.getElementById('info').value,
            available: bookToEdit.available
        };
        
        if (!updatedBook.title || !updatedBook.author || !updatedBook.price || 
            !updatedBook.category || !updatedBook.description) {
            alert('Please fill in all required fields');
            return;
        }
        
        const coverImageInput = document.getElementById('cover-image');
        if (coverImageInput.files[0]) {
            const file = coverImageInput.files[0];
            
            if (!file.type.match('image.*')) {
                alert('Please select an image file (JPEG, PNG, etc.)');
                return;
            }
            
            const reader = new FileReader();
            reader.onload = function(e) {
                updatedBook.cover = e.target.result;
                saveUpdatedBook(updatedBook, books);
            };
            reader.readAsDataURL(file);
        } else {
            saveUpdatedBook(updatedBook, books);
        }
    });
    
    document.getElementById('cover-image').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(event) {
                document.querySelector('.current-cover').src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });
    
    function saveUpdatedBook(updatedBook, allBooks) {
        const updatedBooks = allBooks.map(book => 
            book.id === updatedBook.id ? updatedBook : book
        );
        
        localStorage.setItem('booksData', JSON.stringify(updatedBooks));
        
        alert(`Book updated successfully!`);
        window.location.href = 'books.html';
    }
});