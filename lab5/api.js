const API_URL = 'http://localhost:8000/games';
const UPDATE_INTERVAL_MS = 5 * 60 * 1000;

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('games-container');
    const statusBlock = document.getElementById('games-status');
    const updateInfo = document.getElementById('update-info');
    const refreshBtn = document.getElementById('refresh-btn');

    async function loadGames() {
        statusBlock.textContent = 'Загрузка данных с сервера...';
        statusBlock.className = 'status-block status-block--loading';

        try {
            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(`HTTP ошибка! Статус: ${response.status}`);
            }

            const games = await response.json();

            if (!Array.isArray(games) || games.length === 0) {
                throw new Error('Сервер вернул пустой список игр');
            }

            renderGamesTable(games);

            statusBlock.textContent = `Данные успешно загружено (${games.length} игр)`;
            statusBlock.className = 'status-block status-block--success';
            updateInfo.textContent = `Последнее обновление: ${new Date().toLocaleTimeString('ru-RU')}`;

            console.log('%cИгры загружены:', 'color: green;', games);

        } catch (error) {
            console.error('%cОшибка загрузки:', 'color: red;', error);
            statusBlock.innerHTML = `
                <strong>Ошибка загрузки данных!</strong><br>
                <small>${error.message}</small><br>
                <small>Убедитесь, что mock-json-server запущен:<br>
                <code>npx mock-json-server db.json</code></small>
            `;
            statusBlock.className = 'status-block status-block--error';
        }
    }

    function renderGamesTable(games) {
        let html = `
            <table class="table">
                <thead>
                    <tr>
                        <th class="table__header">ID</th>
                        <th class="table__header">Название игры</th>
                        <th class="table__header">Год выхода</th>
                        <th class="table__header">Платформа</th>
                    </tr>
                </thead>
                <tbody>
        `;
        games.forEach(game => {
            html += `
                <tr>
                    <td class="table__cell">${game.id}</td>
                    <td class="table__cell">${game.title}</td>
                    <td class="table__cell">${game.year}</td>
                    <td class="table__cell">${game.platform}</td>
                </tr>
            `;
        });
        html += `</tbody></table>`;
        container.innerHTML = html;
    }

    loadGames();

    setInterval(() => {
        console.log('Автоматическое обновление данных...');
        loadGames();
    }, UPDATE_INTERVAL_MS);

    refreshBtn.addEventListener('click', () => {
        console.log('Ручное обновление...');
        loadGames();
    });
});