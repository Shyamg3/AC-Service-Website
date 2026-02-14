/**
 * CoolBreeze AC Services - JavaScript for Interactivity
 * Handles: Home page, Login page, Register page, Booking page (validation, price, toggles)
 * Login state: localStorage for "Book Service" access control
 */

document.addEventListener('DOMContentLoaded', function () {

    /* ==================== LOGIN STATE (localStorage) ==================== */
    const LOGIN_STATE_KEY = 'ac_logged_in';

    function isLoggedIn() {
        return localStorage.getItem(LOGIN_STATE_KEY) === 'true';
    }

    function setLoggedIn(value) {
        if (value) {
            localStorage.setItem(LOGIN_STATE_KEY, 'true');
        } else {
            localStorage.removeItem(LOGIN_STATE_KEY);
        }
    }

    /* ==================== MOBILE MENU TOGGLE (Home page only) ==================== */
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function () {
            navMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            document.body.classList.toggle('no-scroll', navMenu.classList.contains('active'));
        });

        navLinks.forEach(function (link) {
            link.addEventListener('click', function () {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                document.body.classList.remove('no-scroll');
            });
        });
    }

    /* ==================== CONTACT FORM (Home page only) ==================== */
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const nameInput = contactForm.querySelector('input[name="name"]');
            const name = nameInput ? nameInput.value.trim() : '';
            alert('Thank you' + (name ? ', ' + name : '') + '! Your message has been received. We will get back to you soon.\n\n(Note: This is a demo - no data is saved.)');
            contactForm.reset();
        });
    }

    /* ==================== SCROLL EFFECT - NAVBAR (Home page only) ==================== */
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    /* ==================== BOOK SERVICE / GET SERVICE NOW: Require login ==================== */
    /* If not logged in → login page; if logged in → booking page */
    const bookingLinks = document.querySelectorAll('a[href="booking.html"]');
    bookingLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            if (isLoggedIn()) {
                window.location.href = 'booking.html';
            } else {
                window.location.href = 'login.html';
            }
        });
    });

    /* ==================== LOGIN PAGE ==================== */
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        const passwordInput = loginForm.querySelector('#password');
        const passwordToggle = loginForm.querySelector('.password-toggle');
        const toggleIcon = passwordToggle ? passwordToggle.querySelector('i') : null;

        if (passwordToggle && passwordInput && toggleIcon) {
            passwordToggle.addEventListener('click', function () {
                const isPassword = passwordInput.type === 'password';
                passwordInput.type = isPassword ? 'text' : 'password';
                toggleIcon.classList.remove(isPassword ? 'fa-eye' : 'fa-eye-slash');
                toggleIcon.classList.add(isPassword ? 'fa-eye-slash' : 'fa-eye');
                passwordToggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
            });
        }

        function showFieldError(formGroup, message) {
            clearFieldError(formGroup);
            const errorEl = document.createElement('span');
            errorEl.className = 'login-field-error';
            errorEl.textContent = message;
            formGroup.appendChild(errorEl);
        }

        function clearFieldError(formGroup) {
            const existing = formGroup.querySelector('.login-field-error');
            if (existing) existing.remove();
        }

        function clearAllLoginErrors() {
            loginForm.querySelectorAll('.login-field-error').forEach(function (el) { el.remove(); });
        }

        const roleSelect = loginForm.querySelector('#role');
        const emailInput = loginForm.querySelector('#email');
        const loginButton = loginForm.querySelector('.login-button');

        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            clearAllLoginErrors();
            let isValid = true;

            const roleGroup = roleSelect.closest('.form-group');
            if (!roleSelect.value.trim()) {
                showFieldError(roleGroup, 'Please select a role (Customer or Admin).');
                isValid = false;
            }

            const emailGroup = emailInput.closest('.form-group');
            if (!emailInput.value.trim()) {
                showFieldError(emailGroup, 'Email is required.');
                isValid = false;
            }

            const passwordGroup = passwordInput.closest('.form-group');
            if (passwordInput.value.length < 6) {
                showFieldError(passwordGroup, 'Password must be at least 6 characters.');
                isValid = false;
            }

            if (!isValid) return;

            const originalContent = loginButton.innerHTML;
            loginButton.disabled = true;
            loginButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';

            setTimeout(function () {
                loginButton.disabled = false;
                loginButton.innerHTML = originalContent;
                setLoggedIn(true); /* Store login state for "Book Service" access */
                alert('Login successful! Redirecting to booking...');
                window.location.href = 'booking.html';
            }, 1500);
        });
    }

    /* ==================== REGISTER PAGE ==================== */
    const registerForm = document.querySelector('.register-form');
    if (registerForm) {

    // ----- UX: Border colors and smooth transition (applied via JS) -----
    const BORDER_VALID = '#22c55e';
    const BORDER_INVALID = '#ef4444';
    const BORDER_TRANSITION = 'border-color 0.3s ease';

    // ----- 9. PASSWORD SHOW/HIDE TOGGLE (for both Password and Confirm Password) -----
    const registerPasswordWrappers = registerForm.querySelectorAll('.password-wrapper');
    registerPasswordWrappers.forEach(function (wrapper) {
        const input = wrapper.querySelector('input');
        const toggleBtn = wrapper.querySelector('.password-toggle');
        const icon = toggleBtn ? toggleBtn.querySelector('i') : null;

        if (!toggleBtn || !input || !icon) return;

        toggleBtn.addEventListener('click', function () {
            const isPassword = input.type === 'password';
            input.type = isPassword ? 'text' : 'password';
            icon.classList.remove(isPassword ? 'fa-eye' : 'fa-eye-slash');
            icon.classList.add(isPassword ? 'fa-eye-slash' : 'fa-eye');
            toggleBtn.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        });
    });

    // ----- Helpers: Show/clear error messages with smooth fade-in animation -----
    function showRegisterError(formGroup, message) {
        clearRegisterError(formGroup);
        const errorEl = document.createElement('span');
        errorEl.className = 'register-field-error';
        errorEl.textContent = message;
        errorEl.style.transition = 'opacity 0.25s ease';
        errorEl.style.opacity = '0';
        formGroup.appendChild(errorEl);
        requestAnimationFrame(function () {
            errorEl.style.opacity = '1';
        });
    }

    function clearRegisterError(formGroup) {
        const existing = formGroup.querySelector('.register-field-error');
        if (existing) existing.remove();
    }

    function clearAllRegisterErrors() {
        registerForm.querySelectorAll('.register-field-error').forEach(function (el) { el.remove(); });
    }

    // ----- 2 & 3. Set green (valid) or red (invalid) border on field; pass null to reset -----
    function setFieldBorder(field, valid) {
        if (!field) return;
        field.style.transition = BORDER_TRANSITION;
        if (valid === true) {
            field.style.borderColor = BORDER_VALID;
        } else if (valid === false) {
            field.style.borderColor = BORDER_INVALID;
        } else {
            field.style.borderColor = '';
        }
    }

    // ----- Clear all border overrides (e.g. after form reset) -----
    function clearAllFieldBorders() {
        const fields = registerForm.querySelectorAll('input, textarea');
        fields.forEach(function (f) { f.style.borderColor = ''; });
    }

    // ----- Form field references -----
    const fullnameInput = registerForm.querySelector('#fullname');
    const emailInputReg = registerForm.querySelector('#email');
    const phoneInput = registerForm.querySelector('#phone');
    const addressInput = registerForm.querySelector('#address');
    const passwordInputReg = registerForm.querySelector('#password');
    const confirmPasswordInput = registerForm.querySelector('#confirm-password');
    const registerButton = registerForm.querySelector('.register-button');

    // ----- Email format validation -----
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email.trim());
    }

    function isValidPhone(phone) {
        const digits = phone.replace(/\D/g, '');
        return digits.length === 10;
    }

    function isValidPassword(password) {
        return password.length >= 6 && /\d/.test(password);
    }

    // ----- 1. Real-time validation: run validator and update border + error message -----
    function validateFullname() {
        const v = fullnameInput.value.trim();
        const group = fullnameInput.closest('.form-group');
        if (!v) {
            setFieldBorder(fullnameInput, false);
            showRegisterError(group, 'Full name is required.');
            return;
        }
        setFieldBorder(fullnameInput, true);
        clearRegisterError(group);
    }

    function validateEmail() {
        const v = emailInputReg.value.trim();
        const group = emailInputReg.closest('.form-group');
        if (!v) {
            setFieldBorder(emailInputReg, false);
            showRegisterError(group, 'Email is required.');
            return;
        }
        const valid = isValidEmail(v);
        setFieldBorder(emailInputReg, valid ? true : false);
        if (!valid) {
            showRegisterError(group, 'Please enter a valid email address.');
            return;
        }
        clearRegisterError(group);
    }

    function validatePhone() {
        const v = phoneInput.value.trim();
        const group = phoneInput.closest('.form-group');
        if (!v) {
            setFieldBorder(phoneInput, false);
            showRegisterError(group, 'Phone number is required.');
            return;
        }
        const valid = isValidPhone(v);
        setFieldBorder(phoneInput, valid ? true : false);
        if (!valid) {
            showRegisterError(group, 'Phone number must be exactly 10 digits.');
            return;
        }
        clearRegisterError(group);
    }

    function validateAddress() {
        if (!addressInput) return;
        const v = addressInput.value.trim();
        const group = addressInput.closest('.form-group');
        if (!v) {
            setFieldBorder(addressInput, false);
            showRegisterError(group, 'Address is required.');
            return;
        }
        setFieldBorder(addressInput, true);
        clearRegisterError(group);
    }

    function validatePassword() {
        const v = passwordInputReg.value;
        const group = passwordInputReg.closest('.form-group');
        if (!v) {
            setFieldBorder(passwordInputReg, null);
            clearRegisterError(group);
            validateConfirmPassword();
            return;
        }
        const valid = isValidPassword(v);
        setFieldBorder(passwordInputReg, valid ? true : false);
        if (!valid) {
            showRegisterError(group, 'Password must be at least 6 characters and contain at least one number.');
        } else {
            clearRegisterError(group);
        }
        validateConfirmPassword();
    }

    function validateConfirmPassword() {
        const v = confirmPasswordInput.value;
        const pwd = passwordInputReg.value;
        const group = confirmPasswordInput.closest('.form-group');
        if (!v) {
            setFieldBorder(confirmPasswordInput, null);
            clearRegisterError(group);
            return;
        }
        const valid = v === pwd && pwd.length > 0;
        setFieldBorder(confirmPasswordInput, valid ? true : false);
        if (!valid) {
            showRegisterError(group, v !== pwd ? 'Passwords do not match.' : 'Please confirm your password.');
        } else {
            clearRegisterError(group);
        }
    }

    // ----- Attach real-time validation on input and blur -----
    fullnameInput.addEventListener('input', validateFullname);
    fullnameInput.addEventListener('blur', validateFullname);
    emailInputReg.addEventListener('input', validateEmail);
    emailInputReg.addEventListener('blur', validateEmail);
    phoneInput.addEventListener('input', validatePhone);
    phoneInput.addEventListener('blur', validatePhone);
    if (addressInput) {
        addressInput.addEventListener('input', validateAddress);
        addressInput.addEventListener('blur', validateAddress);
    }
    passwordInputReg.addEventListener('input', validatePassword);
    passwordInputReg.addEventListener('blur', validatePassword);
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);
    confirmPasswordInput.addEventListener('blur', validateConfirmPassword);

    registerForm.addEventListener('submit', function (e) {
        e.preventDefault();
        clearAllRegisterErrors();

        const fullnameValue = fullnameInput.value.trim();
        const emailValueReg = emailInputReg.value.trim();
        const phoneValue = phoneInput.value.trim();
        const passwordValueReg = passwordInputReg.value;
        const confirmValue = confirmPasswordInput.value;

        let valid = true;
        const fullnameGroup = fullnameInput.closest('.form-group');
        const emailGroupReg = emailInputReg.closest('.form-group');
        const phoneGroup = phoneInput.closest('.form-group');
        const passwordGroupReg = passwordInputReg.closest('.form-group');
        const confirmGroup = confirmPasswordInput.closest('.form-group');

        if (!fullnameValue) {
            showRegisterError(fullnameGroup, 'Full name is required.');
            setFieldBorder(fullnameInput, false);
            valid = false;
        } else { setFieldBorder(fullnameInput, true); }

        if (!emailValueReg) {
            showRegisterError(emailGroupReg, 'Email is required.');
            setFieldBorder(emailInputReg, false);
            valid = false;
        } else if (!isValidEmail(emailValueReg)) {
            showRegisterError(emailGroupReg, 'Please enter a valid email address.');
            setFieldBorder(emailInputReg, false);
            valid = false;
        } else { setFieldBorder(emailInputReg, true); }

        if (!phoneValue) {
            showRegisterError(phoneGroup, 'Phone number is required.');
            setFieldBorder(phoneInput, false);
            valid = false;
        } else if (!isValidPhone(phoneValue)) {
            showRegisterError(phoneGroup, 'Phone number must be exactly 10 digits.');
            setFieldBorder(phoneInput, false);
            valid = false;
        } else { setFieldBorder(phoneInput, true); }

        if (!passwordValueReg) {
            showRegisterError(passwordGroupReg, 'Password is required.');
            setFieldBorder(passwordInputReg, false);
            valid = false;
        } else if (!isValidPassword(passwordValueReg)) {
            showRegisterError(passwordGroupReg, 'Password must be at least 6 characters and contain at least one number.');
            setFieldBorder(passwordInputReg, false);
            valid = false;
        } else { setFieldBorder(passwordInputReg, true); }

        if (!confirmValue) {
            showRegisterError(confirmGroup, 'Please confirm your password.');
            setFieldBorder(confirmPasswordInput, false);
            valid = false;
        } else if (passwordValueReg !== confirmValue) {
            showRegisterError(confirmGroup, 'Passwords do not match.');
            setFieldBorder(confirmPasswordInput, false);
            valid = false;
        } else { setFieldBorder(confirmPasswordInput, true); }

        if (!valid) return;

        // ----- 5. Loading animation on Register button -----
        const originalButtonContent = registerButton.innerHTML;
        registerButton.disabled = true;
        registerButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';

        setTimeout(function () {
            registerButton.disabled = false;
            registerButton.innerHTML = originalButtonContent;
            clearAllFieldBorders();
            alert('Registration successful! Welcome, ' + fullnameValue + '. Redirecting to login...');
            window.location.href = 'login.html';
        }, 1500);
    });

    }

    /* ==================== BOOKING PAGE ==================== */
    /* If not logged in, redirect to login (booking page is protected) */
    if (document.querySelector('.booking-form')) {
        if (!isLoggedIn()) {
            window.location.href = 'login.html';
            return; /* Don't init booking - we're redirecting */
        }
    }

    const bookingForm = document.querySelector('.booking-form');
    if (bookingForm) {

        // ----- 1. DYNAMIC PRICE: Service → Price mapping (₹) -----
        const SERVICE_PRICES = {
            installation: 1500,
            repair: 800,
            'gas-refill': 1200,
            maintenance: 600
        };

        const serviceSelect = bookingForm.querySelector('#service');
        const priceDisplay = document.querySelector('.booking-price-display');

        function updatePrice() {
            const serviceValue = serviceSelect.value;
            if (serviceValue && SERVICE_PRICES[serviceValue] !== undefined) {
                priceDisplay.textContent = '₹' + SERVICE_PRICES[serviceValue];
            } else {
                priceDisplay.textContent = '';
            }
        }

        serviceSelect.addEventListener('change', updatePrice);

        // ----- 2. PREVENT PAST DATES: Set min to today -----
        const dateInput = bookingForm.querySelector('#date');
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);

        // ----- Error helpers -----
        function showBookingError(formGroup, message) {
            clearBookingError(formGroup);
            const errorEl = document.createElement('span');
            errorEl.className = 'booking-field-error';
            errorEl.style.cssText = 'display:block;color:#ef4444;font-size:0.875rem;margin-top:0.35rem;';
            errorEl.textContent = message;
            formGroup.appendChild(errorEl);
        }

        function clearBookingError(formGroup) {
            const existing = formGroup.querySelector('.booking-field-error');
            if (existing) existing.remove();
        }

        function clearAllBookingErrors() {
            bookingForm.querySelectorAll('.booking-field-error').forEach(function (el) { el.remove(); });
        }

        // ----- Field references -----
        const acTypeSelect = bookingForm.querySelector('#ac-type');
        const timeSlotSelect = bookingForm.querySelector('#time-slot');
        const addressTextarea = bookingForm.querySelector('#address');
        const problemTextarea = bookingForm.querySelector('#problem');
        const bookingButton = bookingForm.querySelector('.booking-button');

        // ----- 8. REAL-TIME VALIDATION: Validate each field on input/change -----
        function validateService() {
            const group = serviceSelect.closest('.form-group');
            if (!serviceSelect.value) {
                showBookingError(group, 'Please select a service.');
                return;
            }
            clearBookingError(group);
        }

        function validateAcType() {
            const group = acTypeSelect.closest('.form-group');
            if (!acTypeSelect.value) {
                showBookingError(group, 'Please select AC type.');
                return;
            }
            clearBookingError(group);
        }

        function validateDate() {
            const group = dateInput.closest('.form-group');
            if (!dateInput.value) {
                showBookingError(group, 'Please select a date.');
                return;
            }
            clearBookingError(group);
        }

        function validateTimeSlot() {
            const group = timeSlotSelect.closest('.form-group');
            if (!timeSlotSelect.value) {
                showBookingError(group, 'Please select a time slot.');
                return;
            }
            clearBookingError(group);
        }

        function validateAddress() {
            const group = addressTextarea.closest('.form-group');
            const v = addressTextarea.value.trim();
            if (!v) {
                showBookingError(group, 'Address is required.');
                return;
            }
            clearBookingError(group);
        }

        function validateProblem() {
            const group = problemTextarea.closest('.form-group');
            const v = problemTextarea.value.trim();
            if (!v) {
                showBookingError(group, 'Problem description is required.');
                return;
            }
            clearBookingError(group);
        }

        serviceSelect.addEventListener('change', validateService);
        acTypeSelect.addEventListener('change', validateAcType);
        dateInput.addEventListener('change', validateDate);
        timeSlotSelect.addEventListener('change', validateTimeSlot);
        addressTextarea.addEventListener('input', validateAddress);
        addressTextarea.addEventListener('blur', validateAddress);
        problemTextarea.addEventListener('input', validateProblem);
        problemTextarea.addEventListener('blur', validateProblem);

        // ----- 3, 4, 5, 6, 7. FORM SUBMIT: Validate, show errors, loading, success -----
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            clearAllBookingErrors();

            const serviceValue = serviceSelect.value;
            const acTypeValue = acTypeSelect.value;
            const dateValue = dateInput.value;
            const timeSlotValue = timeSlotSelect.value;
            const addressValue = addressTextarea.value.trim();
            const problemValue = problemTextarea.value.trim();

            let isValid = true;
            const serviceGroup = serviceSelect.closest('.form-group');
            const acTypeGroup = acTypeSelect.closest('.form-group');
            const dateGroup = dateInput.closest('.form-group');
            const timeSlotGroup = timeSlotSelect.closest('.form-group');
            const addressGroup = addressTextarea.closest('.form-group');
            const problemGroup = problemTextarea.closest('.form-group');

            if (!serviceValue) {
                showBookingError(serviceGroup, 'Please select a service.');
                isValid = false;
            }

            if (!acTypeValue) {
                showBookingError(acTypeGroup, 'Please select AC type.');
                isValid = false;
            }

            if (!dateValue) {
                showBookingError(dateGroup, 'Please select a date.');
                isValid = false;
            }

            if (!timeSlotValue) {
                showBookingError(timeSlotGroup, 'Please select a time slot.');
                isValid = false;
            }

            if (!addressValue) {
                showBookingError(addressGroup, 'Address is required.');
                isValid = false;
            }

            if (!problemValue) {
                showBookingError(problemGroup, 'Problem description is required.');
                isValid = false;
            }

            if (!isValid) return;

            // ----- 7. Loading animation on Book Service button -----
            const originalButtonContent = bookingButton.innerHTML;
            bookingButton.disabled = true;
            bookingButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Booking...';

            // ----- 6. Success popup after short delay -----
            setTimeout(function () {
                bookingButton.disabled = false;
                bookingButton.innerHTML = originalButtonContent;
                alert('Booking successful! We will contact you shortly to confirm your appointment.\n\n(Demo – no data is saved.)');
                bookingForm.reset();
                priceDisplay.textContent = '';
            }, 1500);
        });

    }

});
