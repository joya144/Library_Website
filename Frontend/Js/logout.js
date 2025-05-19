document.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('isLogged') || sessionStorage.getItem('isLogged')) {
        const logoutBtn = document.querySelector('.navbar .links #logout');
        console.log(logoutBtn);
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function (e) {
                e.preventDefault();
                if (localStorage.getItem('currentUser')) {
                    localStorage.removeItem('currentUser');
                    localStorage.removeItem('isLogged');
                    localStorage.removeItem('isAdmin');
                } else if (sessionStorage.getItem('currentUser')) {
                    sessionStorage.removeItem('currentUser');
                    sessionStorage.removeItem('isLogged');
                    sessionStorage.removeItem('isAdmin');
                }
                window.location = 'index.html';
            });
        }
    }
});