document.addEventListener("DOMContentLoaded", function () {
    const isLoggedIn = document.body.dataset.loggedIn === "true";
    const isAdmin = document.body.dataset.isAdmin === "true";

    if (isLoggedIn) {
        if (isAdmin) {
            document.getElementById("signupLink").style.display = "none";
            document.getElementById("loginLink").style.display = "none";
            document.getElementById("myBooksLink").style.display = "none";
        } else {
            document.getElementById("signupLink").style.display = "none";
            document.getElementById("loginLink").style.display = "none";
            document.getElementById("addBookLink").style.display = "none";
        }
    } else {
        document.getElementById("myBooksLink").style.display = "none";
        document.getElementById("addBookLink").style.display = "none";
        document.getElementById("logoutLink").style.display = "none";
    }

    
});
