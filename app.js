let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10
function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById ('valorUsuario').value);
    
    console.log(intentos);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento ('p', `Acertaste socio, en ${intentos} ${(intentos === 1) ? 'vez': 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        //El usuario no acertó
      if (numeroDeUsuario > numeroSecreto) {
       asignarTextoElemento('p', 'El número secreto es menor');
     } else {
        asignarTextoElemento('p', 'El número secreto es mayor');
     }
     intentos++;
     limpiarCaja();
    }
    return;
    } 
    
function limpiarCaja() {
   let valorCaja = document.querySelector('#valorUsuario');
   valorCaja.value = '';


}


function generarNumeroSecreto () {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length == numeroMaximo) {
asignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    } else {
//Si el número generado está incluido en la lista
if (listaNumerosSorteados.includes(numeroGenerado)) {
    return generarNumeroSecreto();
} else {
   listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
}
}


}
function condicionesIniciales() {
   asignarTextoElemento('h1','Encuentra el número secreto putita');
asignarTextoElemento('p', `Dame un número entre el 1 y el ${numeroMaximo}`);  
numeroSecreto = generarNumeroSecreto();
intentos = 1;
}
function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el número aleatorio
    //Inicializar el número de intentos
    condicionesIniciales();
    //DEshabilitar boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
    
}
condicionesIniciales();