const listaAmigos = [];
const listaHTML = document.getElementById('listaAmigos');
const resultadoHTML = document.getElementById('resultado');

// Agrega un nombre a la lista
function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();

    if (nombre === '') {
        alert('Por favor, escribe un nombre.');
        return;
    }

    if (listaAmigos.includes(nombre)) {
        alert('Ese nombre ya fue agregado.');
        input.value = '';
        return;
    }

    listaAmigos.push(nombre);
    actualizarListaHTML();
    input.value = '';
}

// Actualiza la lista de nombres en pantalla
function actualizarListaHTML() {
    listaHTML.innerHTML = '';
    listaAmigos.forEach(nombre => {
        const li = document.createElement('li');
        li.textContent = nombre;
        listaHTML.appendChild(li);
    });
}

// Sortea un único ganador
function sortearAmigo() {
    resultadoHTML.innerHTML = '';

    if (listaAmigos.length < 1) {
        alert('Agrega al menos un nombre para hacer el sorteo.');
        return;
    }

    const indiceGanador = Math.floor(Math.random() * listaAmigos.length);
    const ganador = listaAmigos[indiceGanador];

    const li = document.createElement('li');
    li.textContent = `🎉 El ganador es: ${ganador}! 🎉`;
    resultadoHTML.appendChild(li);
}
