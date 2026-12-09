// Плавная прокрутка и валидация формы
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Останавливаем отправку формы

        const email = document.getElementById('email').value;
        const name = document.getElementById('name').value;
        const message = document.getElementById('message').value;

        // Валидация email на наличие @ (по ТЗ)
        if (!email.includes('@')) {
            formStatus.textContent = 'ОШИБКА: Email должен содержать @';
            formStatus.style.color = '#BA1200'; // Brick Ember
            return;
        }

        // Имитация успешной отправки
        formStatus.textContent = 'ДАННЫЕ ПРИНЯТЫ. ОЖИДАЙТЕ ОТВЕТА...';
        formStatus.style.color = '#9DD1F1'; // Baby Blue
        
        // Очистка формы
        form.reset();

        // Через 3 секунды убираем сообщение
        setTimeout(() => {
            formStatus.textContent = '';
        }, 3000);
    });
});