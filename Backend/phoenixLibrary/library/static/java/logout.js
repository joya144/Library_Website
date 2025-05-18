document.addEventListener('DOMContentLoaded', () => {
    logout = document.querySelector('#logout');
    logout.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = "/logout/";
    });
});