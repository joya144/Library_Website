document.addEventListener("DOMContentLoaded", () => {
    
    const isLogged = localStorage.getItem('isLogged') || sessionStorage.getItem('isLogged');

    if (isLogged) {
        alert('You are already logged in. Please log out to reset your password.');
        window.location.href = 'index.html';
        return;
    }

    document.getElementById("email").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("con-pass").value = "";

    const form = document.querySelector("form");
    const errorMessage = document.getElementById("error-message");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("con-pass").value;

        if (newPassword !== confirmPassword) {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "13px"; 
            errorMessage.textContent = "*Passwords do not match.";
            return;
        }

        if (newPassword.length < 6) {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "13px"; 
            errorMessage.textContent = "*Password must be at least 6 characters!";
            return;
        }
    
        const data = JSON.parse(localStorage.getItem("usersData")) || [];
        let userFound = false;

        data.forEach(user => {
            if (user.email === email) {
                user.password = newPassword;  
                userFound = true;
            }
        });

        if (userFound) {
            localStorage.setItem("usersData", JSON.stringify(data));  
            errorMessage.style.color = "white";
            errorMessage.textContent = "Password reset successfully.";

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);
        } else {
            errorMessage.style.color = "red";
            errorMessage.style.fontSize = "15px"; 
            errorMessage.textContent = "*Email not found!";
            form.reset();
        }
    });
});