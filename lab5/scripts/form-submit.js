document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('playerForm');
    const formStatus = document.getElementById('form-status');
    const submitBtn = document.getElementById('submitBtn');

    console.log('form-submit.js загружен');

    if (!form || !formStatus || !submitBtn) {
        console.error('Не найдены элементы:', {
            form: !!form,
            formStatus: !!formStatus,
            submitBtn: !!submitBtn
        });
        return;
    }

    form.addEventListener('submit', async function(event) {
        event.preventDefault();
        console.log('Событие submit сработало');

        if (typeof window.isFormValid === 'function' && !window.isFormValid()) {
            formStatus.textContent = 'Исправьте ошибки перед отправкой!';
            formStatus.className = 'form__status form__status--error';
            return;
        }

        const playerData = {
            login: document.getElementById('login').value.trim(),
            password: document.getElementById('password').value,
            isAgreed: document.getElementById('agree').checked,
            registrationDate: new Date().toLocaleString('ru-RU')
        };

        if (typeof Player === 'function') {
            new Player(playerData.login, playerData.password, playerData.isAgreed)
                .printToConsole();
        } else {
            console.warn('Класс Player не найден — проверь подключение player.js');
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        try {
            console.log('Отправляю POST-запрос на http://localhost:8000/players');

            const response = await fetch('http://localhost:8000/players', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(playerData)
            });

            console.log('📨 Получен ответ, статус:', response.status);

            if (!response.ok) {
                throw new Error(`Ошибка сервера: ${response.status}`);
            }

            const result = await response.json();
            console.log('%cДанные успешно отправлены!', 'color: green; font-size: 14px;', result);

            formStatus.textContent = 'Данные успешно отправлены на сервер!';
            formStatus.className = 'form__status form__status--success';

            form.reset();
            document.querySelectorAll('.form__hint').forEach(h => {
                h.textContent = '';
                h.className = 'form__hint';
            });

        } catch (error) {
            console.error('%cОшибка отправки:', 'color: red; font-size: 14px;', error);
            formStatus.textContent = `Ошибка: ${error.message}`;
            formStatus.className = 'form__status form__status--error';
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить на сервер';
        }
    });
});