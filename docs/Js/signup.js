document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("signupForm");
    const errorMessage = document.getElementById("error-message");

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = form.elements["name"].value.trim();
        const email = form.elements["mail"].value.trim();
        const password = form.elements["pass"].value;
        const confirmPassword = form.elements["con-pass"].value;
        const isAdmin = document.getElementById("lin1").checked;

        if (password !== confirmPassword) {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "13px";
            errorMessage.textContent = "*Passwords do not match!";
            return;
        }

        if (password.length < 6) {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "13px"; 
            errorMessage.textContent = "*Password must be at least 6 characters!";
            return;
        }
        

        const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
        if (!emailRegex.test(email)) {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "13px";
            errorMessage.textContent = "*Please enter a valid Gmail address (e.g., example@gmail.com)";
            return;
        }

        let users = JSON.parse(localStorage.getItem("usersData")) || [];
        const emailExists = users.some(user => user.email === email);
        if (emailExists) {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "13px";
            errorMessage.textContent = "*This email is already registered!";
            return;
        }

        const nameExists = users.some(user => user.name === name);
        if (nameExists) {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "13px";
            errorMessage.textContent = "*This username is already taken!";
        }


        const maxId = users.length > 0 ? Math.max(...users.map(user => user.id)) : 0;

        const newUser = {
            id: maxId + 1,
            name,
            email,
            password,
            role: isAdmin ? "admin" : "user",
            borrowedBooks: isAdmin ? undefined : []
        };

        users.push(newUser);
        localStorage.setItem("usersData", JSON.stringify(users));
        localStorage.setItem("currentUser", newUser.id);
        localStorage.setItem("isAdmin", isAdmin.toString());
        localStorage.setItem("isLogged", "true");

    
        if (newUser.role === "admin") {
            window.location.href = "index.html";
        } else {
            window.location.href = "index.html";
        }
    });
});

