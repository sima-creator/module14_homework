const btn = document.getElementById('btn');
const input = document.getElementById('input');
const errorText = document.getElementById('error');
const container = document.getElementById('container');

btn.addEventListener('click', function() {
    const num = Number(input.value);
    if (isNaN(num) || num > 10 || num < 1) {
        console.log('Ошибка!');
        errorText.textContent = 'Ошибка! Введите число от 1 до 10!';
        return;
    }
    errorText.textContent = 'Загружаем фото...';
    const xhr = new XMLHttpRequest();
    xhr.open('GET', `https://jsonplaceholder.typicode.com/photos?_limit=${num}`);
    xhr.onload = function () {
        if (xhr.status === 200) {
            const photos = JSON.parse(xhr.response);
            console.log(`Полченные фото ${num}шт.: ${photos}`)
            errorText.textContent = '';
            container.innerHTML = '';
            photos.forEach(photo => {
                const img = document.createElement('img');
                img.src = photo.thumbnailUrl;
                img.alt = photo.title;
                container.appendChild(img);
            })
        } else {
            errorText.textContent = `Ошибка сервера: ${xhr.status}`;
        }
    }
    xhr.onerror = function() {
        errorText.textContent = 'Проблемы с соединением!'
    }

    xhr.send()
});