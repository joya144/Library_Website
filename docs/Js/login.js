document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const rememberMe = document.getElementById("lin1"); 

    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        const localUsers = JSON.parse(localStorage.getItem("usersData")) || [];
        const user = localUsers.find(u => u.email === email && u.password === password);

        if (user) {
            const storage = rememberMe.checked ? localStorage : sessionStorage;

            storage.setItem("isLogged", "true");
            storage.setItem("isAdmin", user.role === "admin" ? "true" : "false");
            storage.setItem("currentUser", user.id);

            
            if (user.role === "admin") {
                window.location.href = "index.html";
            } else {
                window.location.href = "index.html";
            }
        } else {
            alert("Invalid email or password!");
        }
    });
});