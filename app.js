// Array para guardar los nombres 
let amigos = [];

// Función para añadir nombre
function agregarAmigo() {

    // Obtener el valor del input
    let nombreAmigo = document.getElementById('amigo').value;
    
    // Alerta de que no hay nada en el input
    if (nombreAmigo == '') {
        alert('Por favor, escribe un nombre.');
        return;
    }
    
    // Agregar el nombre al array
    amigos.push(nombreAmigo);
    
    // Limpiar el input
    document.getElementById('amigo').value = '';
    
    // Agrega el nombre a la lista
    mostrarAmigos();
}

// Función para mostrar el array
function mostrarAmigos() {
    let lista = document.getElementById('listaAmigos');
    
    // Limpiar la lista actual
    lista.innerHTML = '';
    
    // Agregar cada nombre en el array
    for (let i = 0; i < amigos.length; i++) {
        lista.innerHTML = lista.innerHTML + '<li>' + amigos[i] + '</li>';
    }
}

// Función para sortear 
function sortearAmigo() {
    // Verificar que hay amigos en la lista
    if (amigos.length == 0) {
        alert('Debes agregar almenos un amigo.');
        return;
    }
    
    // Generar un número aleatorio
    let numeroAleatorio = Math.random();
    let indiceAleatorio = Math.floor(numeroAleatorio * amigos.length);
    
    // Obtener el amigo seleccionado
    let amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el amigo sorteado
    let resultado = document.getElementById('resultado');
    resultado.innerHTML = '<li>El amigo secreto sorteado es: <strong>' + amigoSorteado + '</strong></li>';
}