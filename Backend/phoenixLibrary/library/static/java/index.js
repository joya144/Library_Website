
// window.addEventListener("DOMContentLoaded", function () {
    
//     const currentUser = localStorage.getItem("currentUser") || sessionStorage.getItem("currentUser");
//     const isAdmin = (localStorage.getItem("isAdmin") || sessionStorage.getItem("isAdmin")) === "true";
//     const loginLink = document.getElementById("loginLink");
//     const signupLink = document.getElementById("signupLink");
//     const authButtons = document.getElementById("authButtons");

//     if (currentUser) {
//         if (loginLink) {
//             loginLink.textContent = "Logout";
//             loginLink.href = "#";

            
//             loginLink.addEventListener("click", function (e) {
//                 e.preventDefault();
//                 if (localStorage.getItem("currentUser")) {
//                     localStorage.removeItem("currentUser");
//                     localStorage.removeItem("isAdmin");
//                     localStorage.removeItem("isLogged");
//                 } else if (sessionStorage.getItem("currentUser")) {
//                     sessionStorage.removeItem("currentUser");
//                     sessionStorage.removeItem("isAdmin");
//                     sessionStorage.removeItem("isLogged");
//                 }
//                 window.location.href = "index.html";
//             });
//         }

//         if (isAdmin) {
//             if (signupLink) {
//                 signupLink.textContent = "Add Book";
//                 signupLink.href = "addBook.html";
//             }
//         } else {
//             if (signupLink) {
//                 signupLink.textContent = "My Books";
//                 signupLink.href = "myBooks.html";
//             }
//         }

//         if (authButtons) authButtons.style.display = "none";
//     }
// });



window.addEventListener("DOMContentLoaded", function () {
    const isLoggedIn = document.body.dataset.loggedIn === "true";
    const isAdmin = document.body.dataset.isAdmin === "true";

    const loginLink = document.getElementById("loginLink");
    const signupLink = document.getElementById("signupLink");
    const myBooksLink = document.getElementById("myBooksLink");
    const addBookLink = document.getElementById("addBookLink");
    const logoutLink = document.getElementById("logoutLink");
    const authButtons = document.getElementById("authButtons");

    if (isLoggedIn) {
        if (isAdmin) {
            // Admin
            if (signupLink) {
                signupLink.textContent = "Add Book";
                signupLink.href = "addbook/";
            }
            if (myBooksLink) myBooksLink.style.display = "none";
        } else {
            // Normal user
            if (signupLink) {
                signupLink.textContent = "My Books";
                signupLink.href = "mybooks/";
            }
            if (addBookLink) addBookLink.style.display = "none";
        }

        if (loginLink) {
            loginLink.textContent = "Logout";
            loginLink.href = "#";
            loginLink.addEventListener("click", function (e) {
                e.preventDefault();
                window.location.href = "/logout/";
            });
        }

        if (authButtons) authButtons.style.display = "none";
    } else {
        if (myBooksLink) myBooksLink.style.display = "none";
        if (addBookLink) addBookLink.style.display = "none";
        if (logoutLink) logoutLink.style.display = "none";
    }
});
