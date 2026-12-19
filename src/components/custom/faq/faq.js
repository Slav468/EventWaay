import "./faq.scss"
// Функция для переворота карточки
function flipFaqItem(item) {
    item.classList.toggle('flipped');
}

// Добавляем обработчики событий после загрузки DOM
document.addEventListener('DOMContentLoaded', function () {
    const faqItems = document.querySelectorAll('[data-faq-item]');

    // Добавляем обработчик клика для каждой карточки
    faqItems.forEach(item => {
        item.addEventListener('click', function () {
            flipFaqItem(this);
        });
    });
});