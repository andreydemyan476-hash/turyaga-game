let progress = 0;
const progressBar = document.getElementById('progress-bar');
const percentage = document.getElementById('percentage');
const loadingScreen = document.getElementById('loading-screen');

// Функция обновления прогресса
function updateProgress() {
    if (progress < 100) {
        progress += 1;
        progressBar.style.width = progress + '%';
        percentage.textContent = progress + '%';
    } else {
        // Когда прогресс достигает 100%, скрываем экран загрузки
        loadingScreen.style.display = 'none';
    }
}

// Запускаем обновление каждую 50 миллисекунд
setInterval(updateProgress, 50);
