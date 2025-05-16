import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'phoenixLibrary.settings')  
django.setup()

from django.contrib.auth.hashers import make_password
from library.models import CustomUser, Book  # adjust app name if needed

# Users data
users_data = [
    {
        "id": 1,
        "name": "Zyad Mohamed",
        "email": "zm857891@gmail.com",
        "password": "123456#",
        "role": "admin"
    },
    {
        "id": 2,
        "name": "Kirollos Michelle",
        "email": "Dark123@gmail.com",
        "password": "654321#",
        "role": "user"
    }
]

# Insert users
user_objs = {}
for user in users_data:
    obj, created = CustomUser.objects.get_or_create(
        id=user['id'],
        defaults={
            'name': user['name'],
            'username': user['email'],
            'email': user['email'],
            'password': make_password(user['password']),
            'role': user['role']
        }
    )
    user_objs[user['id']] = obj

# Books data
books_data = [
    {
        "id": 1,
        "cover": "https://prodimage.images-bn.com/pimages/9781338299144_p0_v4_s600x595.jpg",
        "title": "Harry Potter and the Sorcerer's Stone (Harry Potter Series #1)",
        "author": "J.k.Rowling",
        "illustrator": "Mary GrandPré",
        "category": "Novels",
        "price": "12.99",
        "description": "Harry Potter has never been the star of a Quidditch team...",
        "available": True
    },
    {
        "id": 2,
        "cover": "https://prodimage.images-bn.com/pimages/9780439064866_p0_v3_s600x595.jpg",
        "title": "Harry Potter and the Chamber of Secrets (Harry Potter Series #2)",
        "author": "J.k.Rowling",
        "illustrator": "Mary GrandPré",
        "category": "Children",
        "price": "12.99",
        "description": "The second book in the Harry Potter series...",
        "available": True
    },
    {
        "id": 3,
        "cover": "https://prodimage.images-bn.com/pimages/9781338878943_p0_v2_s600x595.jpg",
        "title": "Harry Potter and the Prisoner of Azkaban",
        "author": "J.k.Rowling",
        "illustrator": "Mary GrandPré",
        "category": "Children",
        "price": "14.99",
        "description": "The third book in the Harry Potter series...",
        "available": True
    },
    {
        "id": 4,
        "cover": "https://prodimage.images-bn.com/pimages/9781338878950_p0_v2_s600x595.jpg",
        "title": "Harry Potter and the Goblet of Fire",
        "author": "J.k.Rowling",
        "illustrator": "Mary GrandPré",
        "category": "Science",
        "price": "15.99",
        "description": "The fourth book in the Harry Potter series...",
        "available": False,
        "borrowed_by_id": 2  # Kirollos
    },
    {
        "id": 5,
        "cover": "https://prodimage.images-bn.com/pimages/9781338878967_p0_v2_s600x595.jpg",
        "title": "Harry Potter and the Order of the Phoenix",
        "author": "J.k.Rowling",
        "illustrator": "Mary GrandPré",
        "category": "Fantasy",
        "price": "16.99",
        "description": "The fifth book in the Harry Potter series...",
        "available": True
    },
    {
        "id": 6,
        "cover": "https://prodimage.images-bn.com/pimages/9781338878974_p0_v2_s600x595.jpg",
        "title": "Harry Potter and the Half-Blood Prince",
        "author": "J.k.Rowling",
        "illustrator": "Mary GrandPré",
        "category": "Fantasy",
        "price": "17.99",
        "description": "The sixth book in the Harry Potter series...",
        "available": False,
        "borrowed_by_id": 2  # Kirollos
    },
    {
        "id": 7,
        "cover": "https://prodimage.images-bn.com/pimages/9781338878981_p0_v2_s600x595.jpg",
        "title": "Harry Potter and the Deathly Hallows",
        "author": "J.k.Rowling",
        "illustrator": "Mary GrandPré",
        "category": "Fantasy",
        "price": "18.99",
        "description": "The final book in the Harry Potter series...",
        "available": True
    }
]

# Insert books
for book in books_data:
    borrowed_user = user_objs.get(book.get("borrowed_by_id"))
    Book.objects.get_or_create(
        id=book["id"],
        defaults={
            "cover": book["cover"],
            "title": book["title"],
            "author": book["author"],
            "illustrator": book["illustrator"],
            "category": book["category"],
            "price": float(book["price"]),
            "description": book["description"],
            "available": book["available"],
            "borrowed_by": borrowed_user if borrowed_user else None
        }
    )

print("Data population complete.")
