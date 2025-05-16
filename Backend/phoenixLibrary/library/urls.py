from django.urls import path
from . import views
urlpatterns = [
    path('', views.home),
    path('books/', views.showBooks),
    path('books/bookDetails/<int:book_id>/', views.bookDetails, name='bookDetails'),
    path('signup/',views.signup),
    path('login/', views.login),
    path('login/forgetPassword/', views.forgetPassword),
    path('addbook/',views.addBook),
    path('books/editBook/<int:book_id>/', views.editBook, name='editBook'),
    path('mybooks/', views.myBooks) 
]
