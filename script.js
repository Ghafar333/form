// DOM Elements
const form = document.getElementById('signupForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirmPassword');
const termsCheckbox = document.getElementById('termsCheckbox');
const googleBtn = document.getElementById('googleSignupBtn');

// Error message elements
const usernameError = document.getElementById('usernameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const confirmError = document.getElementById('confirmError');
const termsError = document.getElementById('termsError');

// Toast notification
const toast = document.getElementById('toast');

// Helper Functions
function showToast(message, isSuccess = true) {
    toast.querySelector('.toast-message').textContent = message;
    toast.querySelector('.toast-icon').textContent = isSuccess ? '✓' : '⚠️';
    toast.style.background = isSuccess 
        ? 'rgba(46, 125, 50, 0.95)' 
        : 'rgba(244, 67, 54, 0.95)';
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function removeError(inputElement, errorElement) {
    inputElement.classList.remove('error-input');
    errorElement.textContent = '';
}

function setError(inputElement, errorElement, message) {
    inputElement.classList.add('error-input');
    errorElement.textContent = message;
}

// Validation Functions
function validateUsername(username) {
    if (!username || username.trim() === '') {
        return 'Username is required';
    }
    if (username.length < 3) {
        return 'Username must be at least 3 characters';
    }
    if (username.length > 20) {
        return 'Username must be less than 20 characters';
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return 'Username can only contain letters, numbers, and underscores';
    }
    return '';
}

function validateEmail(email) {
    if (!email || email.trim() === '') {
        return 'Email is required';
    }
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return 'Please enter a valid email address';
    }
    return '';
}

function validatePassword(password) {
    if (!password) {
        return 'Password is required';
    }
    if (password.length < 8) {
        return 'Password must be at least 8 characters';
    }
    if (!/[A-Z]/.test(password)) {
        return 'Password must contain at least one uppercase letter';
    }
    if (!/[a-z]/.test(password)) {
        return 'Password must contain at least one lowercase letter';
    }
    if (!/[0-9]/.test(password)) {
        return 'Password must contain at least one number';
    }
    return '';
}

function validateConfirmPassword(password, confirm) {
    if (!confirm) {
        return 'Please confirm your password';
    }
    if (password !== confirm) {
        return 'Passwords do not match';
    }
    return '';
}

function validateTerms(checked) {
    if (!checked) {
        return 'You must agree to the Terms & Conditions';
    }
    return '';
}

// Real-time validation (on input)
usernameInput.addEventListener('input', () => {
    const error = validateUsername(usernameInput.value);
    if (error) {
        setError(usernameInput, usernameError, error);
    } else {
        removeError(usernameInput, usernameError);
    }
});

emailInput.addEventListener('input', () => {
    const error = validateEmail(emailInput.value);
    if (error) {
        setError(emailInput, emailError, error);
    } else {
        removeError(emailInput, emailError);
    }
});

passwordInput.addEventListener('input', () => {
    const error = validatePassword(passwordInput.value);
    if (error) {
        setError(passwordInput, passwordError, error);
    } else {
        removeError(passwordInput, passwordError);
    }
    
    // Also validate confirm password if it has content
    if (confirmInput.value) {
        const confirmErrorMsg = validateConfirmPassword(passwordInput.value, confirmInput.value);
        if (confirmErrorMsg) {
            setError(confirmInput, confirmError, confirmErrorMsg);
        } else {
            removeError(confirmInput, confirmError);
        }
    }
});

confirmInput.addEventListener('input', () => {
    const error = validateConfirmPassword(passwordInput.value, confirmInput.value);
    if (error) {
        setError(confirmInput, confirmError, error);
    } else {
        removeError(confirmInput, confirmError);
    }
});

termsCheckbox.addEventListener('change', () => {
    if (termsCheckbox.checked) {
        termsError.textContent = '';
    }
});

// Form Submission
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get values
    const username = usernameInput.value;
    const email = emailInput.value;
    const password = passwordInput.value;
    const confirm = confirmInput.value;
    const termsChecked = termsCheckbox.checked;
    
    // Validate all fields
    const usernameErr = validateUsername(username);
    const emailErr = validateEmail(email);
    const passwordErr = validatePassword(password);
    const confirmErr = validateConfirmPassword(password, confirm);
    const termsErr = validateTerms(termsChecked);
    
    // Display errors
    if (usernameErr) setError(usernameInput, usernameError, usernameErr);
    else removeError(usernameInput, usernameError);
    
    if (emailErr) setError(emailInput, emailError, emailErr);
    else removeError(emailInput, emailError);
    
    if (passwordErr) setError(passwordInput, passwordError, passwordErr);
    else removeError(passwordInput, passwordError);
    
    if (confirmErr) setError(confirmInput, confirmError, confirmErr);
    else removeError(confirmInput, confirmError);
    
    if (termsErr) termsError.textContent = termsErr;
    else termsError.textContent = '';
    
    // Check if all valid
    if (!usernameErr && !emailErr && !passwordErr && !confirmErr && !termsErr) {
        // Success - Show toast and reset form
        showToast('Account created successfully! Welcome aboard! 🎉');
        
        // Optional: Store user data in localStorage (demo purpose only)
        const userData = {
            username: username,
            email: email,
            registeredAt: new Date().toISOString()
        };
        localStorage.setItem('signupDemo_user', JSON.stringify(userData));
        
        // Reset form
        form.reset();
        removeError(usernameInput, usernameError);
        removeError(emailInput, emailError);
        removeError(passwordInput, passwordError);
        removeError(confirmInput, confirmError);
        
        // Log to console (for demo)
        console.log('User registered:', userData);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        showToast('Please fix the errors above', false);
    }
});

// Google Sign Up Simulation (separate handler)
googleBtn.addEventListener('click', () => {
    // Simulate Google OAuth popup/redirect
    showToast('Redirecting to Google Sign In... 🔄');
    
    // Simulate delay (in real app, this would redirect to Google OAuth)
    setTimeout(() => {
        // Demo: Show success with mock data
        const mockGoogleUser = {
            name: 'Google User',
            email: 'user@gmail.com',
            provider: 'Google'
        };
        
        showToast(`Welcome ${mockGoogleUser.name}! (Demo - Google Sign In)`, true);
        console.log('Google sign in demo:', mockGoogleUser);
        
        // In production, you would redirect to:
        // window.location.href = '/auth/google';
    }, 1000);
});

// Language selector demo
document.querySelector('.language').addEventListener('click', () => {
    showToast('🌐 Language selector - More languages coming soon!', false);
});

// Focus effects - remove error when user starts typing
const allInputs = [usernameInput, emailInput, passwordInput, confirmInput];
allInputs.forEach(input => {
    input.addEventListener('focus', () => {
        input.classList.remove('error-input');
        const errorDiv = input.parentElement.querySelector('.error-message');
        if (errorDiv) errorDiv.textContent = '';
    });
});

// Password visibility toggle (optional enhancement)
// Add a small indicator for password strength
passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (password.length > 0) {
        let strength = 0;
        if (password.length >= 8) strength++;
        if (/[A-Z]/.test(password)) strength++;
        if (/[a-z]/.test(password)) strength++;
        if (/[0-9]/.test(password)) strength++;
        
        // You can add a visual strength meter if desired
        if (strength === 4) {
            console.log('Strong password ✓');
        }
    }
});

// Page load animation / greeting
window.addEventListener('load', () => {
    console.log('Signup form loaded — ready for validation');
    // Check if there's any saved demo data
    const savedUser = localStorage.getItem('signupDemo_user');
    if (savedUser) {
        console.log('Previously registered user (demo):', JSON.parse(savedUser));
    }
});