document.addEventListener('DOMContentLoaded', function() {
    const form = document.querySelector('form');
    const coverInput = document.getElementById('cover');
    const coverPreview = document.getElementById('coverPreview');
    const errorDiv = document.querySelector('.error-message');

    // Image preview handler
    coverInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                coverPreview.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        const requiredFields = ['title', 'author', 'price', 'category', 'description'];
        let isValid = true;
        
        requiredFields.forEach(field => {
            const input = document.getElementById(field);
            if (!input.value.trim()) {
                input.style.borderColor = 'red';
                isValid = false;
            }
        });
        
        if (!isValid) {
            errorDiv.textContent = 'Please fill all required fields';
            errorDiv.style.display = 'block';
            return;
        }
        
        // Submit form
        const formData = new FormData(form);
        const submitBtn = form.querySelector('.submit-btn');
        
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Updating...';
        
        fetch(form.action, {
            method: 'POST',
            body: formData
        })
        .then(response => {
            if (response.redirected) {
                window.location.href = response.url;
            }
        })
        .catch(error => {
            errorDiv.textContent = 'Error: ' + error;
            errorDiv.style.display = 'block';
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Update Book';
        });
    });
});