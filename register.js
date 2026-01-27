document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('registerForm');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            // First Name Validation
            const firstNameInput = document.getElementById('firstName');
            const firstNameError = document.getElementById('error-firstName');
            if (firstNameInput.value.trim() === '') {
                firstNameError.style.display = 'block';
                isValid = false;
            } else {
                firstNameError.style.display = 'none';
            }

            // Last Name Validation
            const lastNameInput = document.getElementById('lastName');
            const lastNameError = document.getElementById('error-lastName');
            if (lastNameInput.value.trim() === '') {
                lastNameError.style.display = 'block';
                isValid = false;
            } else {
                lastNameError.style.display = 'none';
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

            // Phone Validation
            const phoneInput = document.getElementById('phone');
            const phoneError = document.getElementById('error-phone');
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (phoneInput.value.trim() === '' || !phoneRegex.test(phoneInput.value.trim())) {
                phoneError.style.display = 'block';
                isValid = false;
            } else {
                phoneError.style.display = 'none';
            }

            // College Validation
            const collegeInput = document.getElementById('college');
            const collegeError = document.getElementById('error-college');
            if (collegeInput.value.trim() === '') {
                collegeError.style.display = 'block';
                isValid = false;
            } else {
                collegeError.style.display = 'none';
            }

            // Event Selection Validation
            const eventInput = document.getElementById('event');
            const eventError = document.getElementById('error-event');
            if (eventInput.value === '') {
                eventError.style.display = 'block';
                isValid = false;
            } else {
                eventError.style.display = 'none';
            }

            // Terms Checkbox Validation
            const termsCheckbox = document.getElementById('terms');
            const termsError = document.getElementById('error-terms');
            if (!termsCheckbox.checked) {
                termsError.style.display = 'block';
                isValid = false;
            } else {
                termsError.style.display = 'none';
            }

            if (isValid) {
                // Collect form data
                const registrationData = {
                    firstName: firstNameInput.value.trim(),
                    lastName: lastNameInput.value.trim(),
                    email: emailInput.value.trim(),
                    phone: phoneInput.value.trim(),
                    college: collegeInput.value.trim(),
                    event: eventInput.value,
                    teamName: document.getElementById('teamName').value.trim(),
                    registrationDate: new Date().toLocaleString()
                };

                // Log registration data (in real scenario, send to backend)
                console.log('Registration Data:', registrationData);

                // Simulate form submission
                const submitBtn = registerForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Registering...';
                submitBtn.disabled = true;

                setTimeout(() => {
                    // Show success message
                    document.getElementById('success-msg').style.display = 'block';
                    registerForm.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;

                    // Scroll to success message
                    document.getElementById('success-msg').scrollIntoView({ behavior: 'smooth' });

                    // Hide success message after 6 seconds
                    setTimeout(() => {
                        document.getElementById('success-msg').style.display = 'none';
                    }, 6000);
                }, 1500);
            }
        });
    }
});
