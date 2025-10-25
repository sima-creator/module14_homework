const btn = document.getElementById('btn');
const errorText = document.getElementById('error');
const container = document.getElementById('container');

document.addEventListener('DOMContentLoaded', function() {
    const savedPhotos = localStorage.getItem('lastPhotos');
    if (savedPhotos) {
        const photos = JSON.parse(savedPhotos);
        displayPhotos(photos);
        
        document.getElementById('input-1').value = localStorage.getItem('lastPage') || '';
        document.getElementById('input-2').value = localStorage.getItem('lastLimit') || '';
    }
});

btn.addEventListener('click', function() {
    const pageNum = Number(document.getElementById('input-1').value);
    const limitNum = Number(document.getElementById('input-2').value);

    const isPageInvalid = pageNum > 10 || pageNum < 1 || isNaN(pageNum);
    const isLimitInvalid = limitNum > 10 || limitNum < 1 || isNaN(limitNum);

    if (isPageInvalid && isLimitInvalid) {
        errorText.textContent = 'Номер страницы и лимит вне диапазона от 1 до 10';
        return;
    }

    if (isPageInvalid) {
        errorText.textContent = 'Номер страницы вне диапазона от 1 до 10';
        return;
    }

    if (isLimitInvalid) {
        errorText.textContent = 'Лимит вне диапазона от 1 до 10';
        return;
    }

    fetch(`https://jsonplaceholder.typicode.com/photos?_page=${pageNum}&_limit=${limitNum}`)
        .then(response => {
            if(!response.ok) {
                throw new Error(`Ошибка: ${response.status}`)
            }
            return response.json()
        })
        .then(photos => {
            localStorage.setItem('lastPhotos', JSON.stringify(photos));
            localStorage.setItem('lastPage', pageNum.toString());
            localStorage.setItem('lastLimit', limitNum.toString());

            displayPhotos(photos)
        })
        .catch(error => {
            console.log(`Ошибка: ${error}`)
            errorText.textContent = `Ошибка: ${error.message}`
        })
})

function displayPhotos(photos) {
    container.innerHTML = '';

    if(photos.length === 0) {
        errorText.textContent = 'Фотографии не найдены';
        return;
    }


    photos.forEach(photo => {
        const img = document.createElement('img');
        img.src = photo.thumbnailUrl;
        img.alt = photo.title;
        container.appendChild(img)
    })
}