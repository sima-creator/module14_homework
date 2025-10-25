const firstInput = document.getElementById('input-1');
const secondInput = document.getElementById('input-2');
const btn = document.getElementById('btn');
const errorText = document.getElementById('error');
const container = document.getElementById('container');

btn.addEventListener('click', function() {
    const firstNum = Number(firstInput.value);
    const secondNum = Number(secondInput.value);

    if (firstNum > 300 || firstNum < 100 || secondNum > 300 || secondNum < 100 || isNaN(firstNum) || isNaN(secondNum)) {
        errorText.textContent = 'Одно из чисел вне диапазона от 100 до 300';
        console.log('error');
        return;
    }

    container.innerHTML = ''

    fetch(`https://dummyimage.com/${firstNum}x${secondNum}/`)
        .then(response => response.blob())
        .then(blob => {
            const img = document.createElement('img');
            img.src = URL.createObjectURL(blob);
            container.appendChild(img)
        })
        .catch(error => console.log('Ошибка: ', error))
})