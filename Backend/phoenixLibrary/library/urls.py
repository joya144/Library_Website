from django.urls import path
from . import views
from django.conf.urls.static import static
from django.conf import settings

urlpatterns = [
    path('', views.home , name='home'),
    path('books/', views.showBooks),
    path('books/<str:ctg>/', views.showBooksByCategory),
    path('books/<int:book_id>', views.deleteBook),
    path('books/bookDetails/<int:book_id>/', views.bookDetails, name='bookDetails'),
    path('signup/',views.signup ,name='signup'),
    path('login/', views.login_view, name='login'),
    path('login/forgetPassword/', views.forgetPassword ,name='forgetPassword'),
    path('addbook/',views.addBook, name='addbook'),
    path('books/editBook/<int:book_id>/', views.editBook, name='editBook'),
    path('mybooks/', views.myBooks) ,
    path('books/<int:book_id>/borrow-book/', views.borrow_book, name='borrow_book'),
    path('mybooks/<int:book_id>', views.returnBook),
    path('logout/', views.logout_view, name='logout'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)