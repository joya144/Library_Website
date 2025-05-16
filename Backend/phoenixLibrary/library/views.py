from django.shortcuts import render
from library.models import Book
# Create your views here.

def home(request):
    return render(request,'index.html')

def showBooks(request):
    books = Book.objects.all()
    return render(request, 'books.html', {
        'books' : books
    })

def signup(request):
    return render(request, 'signup.html')

def login(request):
    return render(request, 'login.html')

def addBook(request):
    return render(request, 'addBook.html')

def forgetPassword(request):
    return render(request, 'forgetPassword.html')

def editBook(request, book_id):
    return render(request, 'editBook.html')

def myBooks(request):
    return render(request, 'myBooks.html')

def bookDetails(request,book_id):
    return render(request, 'bookDetails.html')