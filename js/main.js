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

const shareButton = document.querySelector('#share-site');
const shareResult = document.querySelector('#share-result');

if (navigator.share || navigator.clipboard) {
    shareButton.hidden = false;
    shareButton.addEventListener('click', async () => {
        const url = new URL('.', window.location.href).href;
        try {
            if (navigator.share) {
                await navigator.share({ title: document.title, url });
            } else {
                await navigator.clipboard.writeText(url);
                shareResult.textContent = 'Посилання скопійовано.';
            }
        } catch (error) {
            if (error.name !== 'AbortError') {
                shareResult.textContent = 'Скопіюйте адресу з рядка браузера.';
            }
        }
    });
}
