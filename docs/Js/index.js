if (!localStorage.getItem('booksData')) {
    const books =  [
        {
            "id": 1,
            "cover": "https://prodimage.images-bn.com/pimages/9781338299144_p0_v4_s600x595.jpg",
            "title": "Harry Potter and the Sorcerer's Stone (Harry Potter Series #1)",
            "author": "J.k.Rowling",
            "illustrator": "Mary GrandPré",
            "category": "Novels",
            "price": "$12.99",
            "description": "Harry Potter has never been the star of a Quidditch team, scoring points while riding a broom far above the ground. He knows no spells, has never helped to hatch a dragon, and has never worn a cloak of invisibility.",
            "available": true
        },
        {
            "id": 2,
            "cover": "https://prodimage.images-bn.com/pimages/9780439064866_p0_v3_s600x595.jpg",
            "title": "Harry Potter and the Chamber of Secrets (Harry Potter Series #2)",
            "author": "J.k.Rowling",
            "illustrator": "Mary GrandPré",
            "category": "Children",
            "price": "$12.99",
            "description": "The second book in the Harry Potter series, following Harry's second year at Hogwarts as he investigates the mysterious Chamber of Secrets.",
            "available": true
        },
        {
            "id": 3,
            "cover": "https://prodimage.images-bn.com/pimages/9781338878943_p0_v2_s600x595.jpg",
            "title": "Harry Potter and the Prisoner of Azkaban: 25th Anniversary Edition (Harry Potter Series #3)",
            "author": "J.k.Rowling",
            "illustrator": "Mary GrandPré",
            "category": "Children",
            "price": "$14.99",
            "description": "The third book in the Harry Potter series, featuring Sirius Black's escape from Azkaban and Harry's discovery of new truths about his past.",
            "available": true
        },
        {
            "id": 4,
            "cover": "https://prodimage.images-bn.com/pimages/9781338878950_p0_v2_s600x595.jpg",
            "title": "Harry Potter and the Goblet of Fire: 25th Anniversary Edition (Harry Potter Series #4)",
            "author": "J.k.Rowling",
            "illustrator": "Mary GrandPré",
            "category": "Science",
            "price": "$15.99",
            "description": "The fourth book in the Harry Potter series, where Harry is unexpectedly entered into the dangerous Triwizard Tournament.",
            "available": false
        },
        {
            "id": 5,
            "cover": "https://prodimage.images-bn.com/pimages/9781338878967_p0_v2_s600x595.jpg",
            "title": "Harry Potter and the Order of the Phoenix: 25th Anniversary Edition (Harry Potter Series #5)",
            "author": "J.k.Rowling",
            "illustrator": "Mary GrandPré",
            "category": "Fantasy",
            "price": "$16.99",
            "description": "The fifth book in the Harry Potter series, where Harry forms Dumbledore's Army and faces the return of Lord Voldemort.",
            "available": true
        },
        {
            "id": 6,
            "cover": "https://prodimage.images-bn.com/pimages/9781338878974_p0_v2_s600x595.jpg",
            "title": "Harry Potter and the Half-Blood Prince: 25th Anniversary Edition (Harry Potter Series #6)",
            "author": "J.k.Rowling",
            "illustrator": "Mary GrandPré",
            "category": "Fantasy",
            "price": "$17.99",
            "description": "The sixth book in the Harry Potter series, where Harry learns about Voldemort's past and the mysterious Half-Blood Prince.",
            "available": false
        },
        {
            "id": 7,
            "cover": "https://prodimage.images-bn.com/pimages/9781338878981_p0_v2_s600x595.jpg",
            "title": "Harry Potter and the Deathly Hallows: 25th Anniversary Edition (Harry Potter Series #7)",
            "author": "J.k.Rowling",
            "illustrator": "Mary GrandPré",
            "category": "Fantasy",
            "price": "$18.99",
            "description": "The final book in the Harry Potter series, where Harry, Ron, and Hermione set out to destroy Voldemort's Horcruxes and face the ultimate battle.",
            "available": true
        }
     ];
    localStorage.setItem('booksData', JSON.stringify(books));
}

if (!localStorage.getItem('usersData')) {
    const users = [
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
            "role": "user",
            "borrowedBooks": [4, 6]
        }
    ];
    localStorage.setItem('usersData', JSON.stringify(users));
}

window.addEventListener("DOMContentLoaded", function () {
    
    const currentUser = localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser");
    const isAdmin = (localStorage.getItem("isAdmin") || sessionStorage.getItem("isAdmin")) === "true";
    const loginLink = document.getElementById("loginLink");
    const signupLink = document.getElementById("signupLink");
    const authButtons = document.getElementById("authButtons");

    if (currentUser) {
        if (loginLink) {
            loginLink.textContent = "Logout";
            loginLink.href = "#";

            
            loginLink.addEventListener("click", function (e) {
                e.preventDefault();
                if (localStorage.getItem("currentUser")) {
                    localStorage.removeItem("currentUser");
                    localStorage.removeItem("isAdmin");
                    localStorage.removeItem("isLogged");
                } else if (sessionStorage.getItem("currentUser")) {
                    sessionStorage.removeItem("currentUser");
                    sessionStorage.removeItem("isAdmin");
                    sessionStorage.removeItem("isLogged");
                }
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
    }
});