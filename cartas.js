const papelSfx = new Audio('./papel.mp3');
const carta = document.querySelector('.carta');
const modal = document.querySelector('.modal');
const textoCarta = document.querySelector('[index="texto-carta"]');
let counter = 0;

function locationRandomiser() {
    carta.style.width = 25 - (5 * counter) + '%';
    carta.style.position = 'absolute';
    carta.style.top = Math.random() * (5 + (counter * 5)) + '%';
    carta.style.left = Math.random() * (100 - parseInt(carta.style.width)) + '%';
    if (counter === 1) {
        textoCarta.textContent = 'Uy.';
    } else if (counter === 2) {
        textoCarta.textContent = 'Puedes abrirla, ¿sabes?';
    } else if (counter === 3) {
        textoCarta.textContent = 'Estoy aburrido.';
    } else if (counter === 4) {
        textoCarta.textContent = '¡Ándale!';
    }
};

carta.addEventListener('click', () => {
    if (counter < 4) {
        counter++;
        locationRandomiser();
    } else if (counter === 4) {
        counter++;
        carta.style.width = 30 + '%';
        carta.style.position = 'static';
        textoCarta.textContent = 'Ya, toma.';
    } else {
        carta.src = './carta-abrir.svg';
        modal.style.display = 'flex';
        papelSfx.play();
    }
});

modal.addEventListener('click', () => {
    modal.style.display = 'none';
    papelSfx.play();
});