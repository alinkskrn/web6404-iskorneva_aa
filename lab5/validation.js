document.addEventListener('DOMContentLoaded', () => {
    const loginInput = document.getElementById('login');
    const passwordInput = document.getElementById('password');
    const agreeInput = document.getElementById('agree');

    const loginHint = document.getElementById('login-hint');
    const passwordHint = document.getElementById('password-hint');
    const agreeHint = document.getElementById('agree-hint');
    const formStatus = document.getElementById('form-status');

    const validity = {
        login: false,
        password: false,
        agree: false
    };

    loginInput.addEventListener('input', () => {
        const value = loginInput.value.trim();
        if (value.length === 0) {
            setHint(loginHint, 'Поле обязательно для заполнения', 'error');
            validity.login = false;
        } else if (value.length < 3) {
            setHint(loginHint, `Слишком коротко (${value.length}/3 символов)`, 'error');
            validity.login = false;
        } else if (value.length > 20) {
            setHint(loginHint, `Слишком длинно (макс. 20 символов)`, 'error');
            validity.login = false;
        } else {
            setHint(loginHint, 'Логин подходит', 'success');
            validity.login = true;
        }
        updateFormStatus();
    });

    passwordInput.addEventListener('input', () => {
        const value = passwordInput.value;
        if (value.length === 0) {
            setHint(passwordHint, 'Поле обязательно для заполнения', 'error');
            validity.password = false;
        } else if (value.length < 6) {
            setHint(passwordHint, `Слишком коротко (${value.length}/6 символов)`, 'error');
            validity.password = false;
        } else {
            setHint(passwordHint, 'Пароль подходит', 'success');
            validity.password = true;
        }
        updateFormStatus();
    });

    agreeInput.addEventListener('change', () => {
        if (!agreeInput.checked) {
            setHint(agreeHint, 'Необходимо согласие', 'error');
            validity.agree = false;
        } else {
            setHint(agreeHint, 'Спасибо за согласие', 'success');
            validity.agree = true;
        }
        updateFormStatus();
    });

    function setHint(element, text, type) {
        element.textContent = text;
        element.className = 'form__hint form__hint--' + type;
    }

    function updateFormStatus() {
        const allValid = Object.values(validity).every(v => v === true);
        if (allValid) {
            formStatus.textContent = 'Все поля заполнены корректно. Можно отправлять!';
            formStatus.className = 'form__status form__status--success';
        } else {
            formStatus.textContent = 'Заполните все поля корректно';
            formStatus.className = 'form__status form__status--warning';
        }
    }

    window.isFormValid = () => Object.values(validity).every(v => v === true);
});