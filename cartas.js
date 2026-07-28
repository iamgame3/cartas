const papelSfx = new Audio('./papel.mp3');
const carta = document.querySelector('.carta');
const modal = document.querySelector('.modal');

carta.addEventListener('click', () => {
    carta.src = './carta-abrir.svg';
    modal.style.display = 'flex';
    papelSfx.play();
});

modal.addEventListener('click', () => {
    modal.style.display = 'none';
    papelSfx.play();
});