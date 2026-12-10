const form = document.querySelector('#order-form');
const direction = document.querySelector('#direction');
const phone = document.querySelector('#phone');
const result = document.querySelector('#order-result');

for (const link of document.querySelectorAll('[data-direction]')) {
    link.addEventListener('click', () => {
        direction.value = link.dataset.direction;
        result.textContent = '';
    });
}

form.addEventListener('input', () => {
    phone.setCustomValidity('');
    result.textContent = '';
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const number = phone.value.trim().replace(/[\s().-]/g, '');
    if (!/^\+?[0-9]{7,15}$/.test(number)) {
        phone.setCustomValidity('Введіть номер із 7–15 цифр.');
        phone.reportValidity();
        return;
    }

    const label = direction.selectedOptions[0].textContent;
    result.textContent = `Заявка на напрям «${label}» пройшла перевірку в браузері.`;
});

form.querySelector('[type="submit"]').disabled = false;
