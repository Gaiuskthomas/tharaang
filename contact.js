
document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            // Name Validation
            const nameInput = document.getElementById('name');
            const nameError = document.getElementById('error-name');
            if (nameInput.value.trim() === '') {
                nameError.style.display = 'block';
                isValid = false;
            } else {
                nameError.style.display = 'none';
            }

            // Email Validation
            const emailInput = document.getElementById('email');
            const emailError = document.getElementById('error-email');
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                emailError.style.display = 'block';
                isValid = false;
            } else {
                emailError.style.display = 'none';
            }

            // Message Validation
            const msgInput = document.getElementById('message');
            const msgError = document.getElementById('error-message');
            if (msgInput.value.trim() === '') {
                msgError.style.display = 'block';
                isValid = false;
            } else {
                msgError.style.display = 'none';
            }

            if (isValid) {
                // Simulate form submission
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    document.getElementById('success-msg').style.display = 'block';
                    contactForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;

                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        document.getElementById('success-msg').style.display = 'none';
                    }, 5000);
                }, 1500);
            }
        });
    }
});
