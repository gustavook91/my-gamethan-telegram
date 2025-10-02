let score = 0;
const scoreElement = document.getElementById('score');
const clickButton = document.getElementById('clickButton');

clickButton.addEventListener('click', () => {
    score++;
    scoreElement.textContent = score;
    // Esta parte es para enviar la puntuación a Telegram en un futuro
    // Por ahora, solo es un juego local
});
