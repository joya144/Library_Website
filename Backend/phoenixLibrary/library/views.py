from django.shortcuts import render , get_object_or_404, redirect
from library.forms import CustomUserCreationForm , LoginForm
from django.contrib.auth.decorators import login_required
from django.contrib.auth import login, authenticate
from django.contrib.auth import get_user_model
from django.contrib.auth import logout
from .forms import ForgetPasswordForm
from django.http import JsonResponse
from django.db.models import Q
from .models import Book
from django.views.decorators.csrf import csrf_exempt


def signup(request):
    if request.method == 'POST':
        form = CustomUserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            user.backend = 'django.contrib.auth.backends.ModelBackend'
            login(request, user)  # Log the user in after signup
            if user.role == 'admin':
                return redirect('home')  # Redirect to home page
            return redirect('home')  # Redirect to home page for users
        else:
            # Pass form errors to template
            return render(request, 'signup.html', {'form': form})
    else:
        form = CustomUserCreationForm()
    return render(request, 'signup.html', {'form': form})

def login_view(request):
    if request.method == 'POST':
        form = LoginForm(request.POST)
        if form.is_valid():
            email = form.cleaned_data['email']
            password = form.cleaned_data['password']
            user = authenticate(request, username=email, password=password)
            if user is not None:
                login(request, user)
                if form.cleaned_data['remember_me']:
                    request.session.set_expiry(30 * 24 * 60 * 60)  
                else:
                    request.session.set_expiry(0) 
                return redirect('home')
            else:
                form.add_error(None, "Invalid email or password.")
                return render(request, 'login.html', {'form': form})
        else:
            return render(request, 'login.html', {'form': form})
    else:
        form = LoginForm()
    return render(request, 'login.html', {'form': form})

User = get_user_model()
def forgetPassword(request):
    error = None
    success = None
    if request.method == "POST":
        form = ForgetPasswordForm(request.POST)
        if form.is_valid():
            email = form.cleaned_data['email']
            new_password = form.cleaned_data['new_password']
            try:
                user = User.objects.get(email=email)
                user.set_password(new_password)
                user.save()
                success = "Password updated successfully."
                form = ForgetPasswordForm()  # reset form after success
            except User.DoesNotExist:
                error = "User with this email does not exist."
        else:
            error = "Please correct the errors below."
    else:
        form = ForgetPasswordForm()
    return render(request, 'forgetPassword.html', {
        'form': form,
        'error': error,
        'success': success
    })


def logout_view(request):
    logout(request)
    return redirect('home')

@login_required
def borrow_book(request, book_id):
    book = get_object_or_404(Book, pk=book_id)
    user = request.user
    if request.method == 'POST':
        if book.available and user.role == 'user':
            book.available = False
            book.save()
            user.borrowed_books.add(book)
            user.save()
            return redirect('bookDetails', book_id=book.id)
    return redirect('bookDetails', book_id=book.id)


def bookDetails(request, book_id):
    book = get_object_or_404(Book, id=book_id)
    return render(request, 'bookDetails.html', {
        'book' : book
    })

def home(request):
    return render(request,'index.html')

def showBooks(request):
    value = request.GET.get('value', '')
    if value:
        books = Book.objects.filter(
            Q(title__icontains=value) | Q(author__icontains=value)
        )
    else:
        books = Book.objects.all()
    return render(request, 'books.html', {
        'books' : books
    })

def showBooksByCategory(request, ctg):
    books = Book.objects.filter(category=ctg)
    data = [
        {
            'id': book.id,
            'title': book.title,
            'author': book.author,
            'cover': book.cover.url if book.cover else None,
        }
        for book in books
    ]
    return JsonResponse(data, safe=False)

def deleteBook(request,book_id):
    if request.method == "DELETE":
        try:
            book = Book.objects.get(id=book_id)
            book.delete()
            return JsonResponse({"success": True})
        except Book.DoesNotExist:
            return JsonResponse({"success": False, "error": "Book not found"}, status=404)

@csrf_exempt
def addBook(request):
    if request.method == 'POST':
        try:
            # Create book with image
            book = Book(
                title=request.POST['title'],
                author=request.POST['author'],
                category=request.POST['category'],
                price=request.POST['price'],
                description=request.POST['description'],
                cover=request.FILES['cover'],  # This handles the file upload
                available=True
            )
            book.save()
            return redirect('/books/')
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)
    return render(request, 'addBook.html')

@csrf_exempt
def editBook(request, book_id):
    book = get_object_or_404(Book, id=book_id)

    if request.method == 'POST':
        try:
            # Update book
            book.title = request.POST['title']
            book.author = request.POST['author']
            book.illustrator = request.POST.get('illustrator', '')
            book.category = request.POST['category']
            book.price = request.POST['price']
            book.description = request.POST['description']

            if 'cover' in request.FILES:
                book.cover = request.FILES['cover']

            book.save()
            return redirect('/books/')
        except Exception as e:
            return JsonResponse({'status': 'error', 'message': str(e)}, status=400)

    return render(request, 'editBook.html', {
        'book': {
            'title': book.title,
            'author': book.author,
            'illustrator': book.illustrator,
            'price': book.price,
            'category': book.category,
            'description': book.description,
            'cover_url': book.cover.url
        }
    })

def myBooks(request):
    user = request.user
    userBooks = user.borrowed_books.all()
    return render(request, 'myBooks.html',{
        'userBooks' : userBooks
    })


def returnBook(request,book_id):
    if request.method == "POST":
        try:
            book = Book.objects.get(id = book_id)
            book.available = True
            book.borrowed_by = None
            book.save()
            return JsonResponse({"success": True})
        except Book.DoesNotExist:
            return JsonResponse({"success": False, "error": "Book not found"}, status=404)
