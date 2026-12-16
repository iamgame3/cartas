const papelSfx = new Audio('./papel.mp3');
const carta = document.querySelector('.carta');
const modal = document.querySelector('.modal');
const snow = document.querySelector('.snowflakes');

carta.addEventListener('click', () => {
    modal.style.display = 'block';
    carta.src = './carta-abrir.svg';
    snow.style.display = 'none';
    papelSfx.play();
});

modal.addEventListener('click', () => {
    modal.style.display = 'none';
    snow.style.display = 'block';
    papelSfx.play();
});
