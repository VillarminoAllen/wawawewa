// 1. Handle the 3-second Loading Sequence
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        const mainContent = document.getElementById('main-content');

        loader.style.opacity = '0';
        loader.style.visibility = 'hidden';
        mainContent.classList.remove('hidden');
    }, 3000); // 3000ms = 3 seconds
});

// 2. Handle Tab Switching (Login vs Signup)
function switchTab(type) {
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');
    const buttons = document.querySelectorAll('.tab-btn');

    if (type === 'login') {
        loginForm.classList.remove('hidden');
        signupForm.classList.add('hidden');
        buttons[0].classList.add('active');
        buttons[1].classList.remove('active');
    } else {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        buttons[0].classList.remove('active');
        buttons[1].classList.add('active');
    }
}

// 3. Show/Hide Password Toggle
function togglePassword(inputId, iconEl) {
    const input = document.getElementById(inputId);
    if (input.type === 'password') {
        input.type = 'text';
        iconEl.textContent = '🙈';
    } else {
        input.type = 'password';
        iconEl.textContent = '👁️';
    }
}

// 4. Validation Helpers
function showError(inputEl, message) {
    clearError(inputEl);
    inputEl.style.borderColor = '#f87171';
    const err = document.createElement('p');
    err.className = 'field-error';
    err.textContent = message;
    inputEl.parentNode.insertBefore(err, inputEl.nextSibling);
}

function clearError(inputEl) {
    inputEl.style.borderColor = '';
    const next = inputEl.nextSibling;
    if (next && next.classList && next.classList.contains('field-error')) {
        next.remove();
    }
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function getPasswordStrength(password) {
    let score = 0;
    if (password.length >= 8)          score++;
    if (/[A-Z]/.test(password))        score++;
    if (/[0-9]/.test(password))        score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
}

function updateStrengthBar(password) {
    const bar   = document.getElementById('strength-fill');
    const label = document.getElementById('strength-label');
    if (!bar || !label) return;

    const score   = getPasswordStrength(password);
    const levels  = ['', 'Weak', 'Fair', 'Good', 'Strong'];
    const colors  = ['', '#f87171', '#fbbf24', '#60a5fa', '#4ade80'];
    const widths  = ['0%', '25%', '50%', '75%', '100%'];

    bar.style.width      = widths[score];
    bar.style.background = colors[score];
    label.textContent    = password.length ? levels[score] : '';
}

// 5. Remember Me
function saveRememberMe(email) {
    localStorage.setItem('rememberedEmail', email);
}

function loadRememberMe() {
    const saved      = localStorage.getItem('rememberedEmail');
    const emailInput = document.getElementById('login-email');
    const checkbox   = document.getElementById('remember-me');
    if (saved && emailInput && checkbox) {
        emailInput.value = saved;
        checkbox.checked = true;
    }
}

// 6. Login Submit
function handleLogin(e) {
    e.preventDefault();
    let valid = true;

    const email    = document.getElementById('login-email');
    const password = document.getElementById('login-password');
    const remember = document.getElementById('remember-me');

    clearError(email);
    clearError(password);

    if (!email.value.trim()) {
        showError(email, 'Email is required.');
        valid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        valid = false;
    }

    if (!password.value) {
        showError(password, 'Password is required.');
        valid = false;
    } else if (password.value.length < 6) {
        showError(password, 'Password must be at least 6 characters.');
        valid = false;
    }

    if (!valid) return;

    if (remember && remember.checked) {
        saveRememberMe(email.value.trim());
    } else {
        localStorage.removeItem('rememberedEmail');
    }

    // Redirect to dashboard
    window.location.href = 'dashboard.html';
}

// 7. Signup Submit
function handleSignup(e) {
    e.preventDefault();
    let valid = true;

    const name     = document.getElementById('signup-name');
    const email    = document.getElementById('signup-email');
    const password = document.getElementById('signup-password');

    clearError(name);
    clearError(email);
    clearError(password);

    if (!name.value.trim()) {
        showError(name, 'Full name is required.');
        valid = false;
    }

    if (!email.value.trim()) {
        showError(email, 'Email is required.');
        valid = false;
    } else if (!isValidEmail(email.value.trim())) {
        showError(email, 'Please enter a valid email address.');
        valid = false;
    }

    if (!password.value) {
        showError(password, 'Password is required.');
        valid = false;
    } else if (getPasswordStrength(password.value) < 2) {
        showError(password, 'Password is too weak. Add numbers or symbols.');
        valid = false;
    }

    if (!valid) return;

    alert('Account created! Please log in.');
    switchTab('login');
}

// 8. On DOM Ready — load remembered email + live strength bar
document.addEventListener('DOMContentLoaded', () => {
    loadRememberMe();

    const signupPassword = document.getElementById('signup-password');
    if (signupPassword) {
        signupPassword.addEventListener('input', () => {
            updateStrengthBar(signupPassword.value);
        });
    }
});