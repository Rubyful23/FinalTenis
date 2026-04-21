let index = 0;
const jugadores = document.querySelectorAll('.jugador');

function mostrarJugador(i) {
    jugadores.forEach(j => {
        j.classList.add('oculto');

        setTimeout(() => {
            j.classList.add('d-none');
        }, 300);
    });

    setTimeout(() => {
        jugadores[i].classList.remove('d-none');

        setTimeout(() => {
            jugadores[i].classList.remove('oculto');
        }, 50);
    }, 300);
}

function siguiente() {
    index = (index + 1) % jugadores.length;
    mostrarJugador(index);
}

function anterior() {
    index = (index - 1 + jugadores.length) % jugadores.length;
    mostrarJugador(index);
}