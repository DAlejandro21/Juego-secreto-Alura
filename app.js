let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = []
let numeroMaximo = 10

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
  let elementoHTML = document.querySelector(elemento);
  elementoHTML.innerHTML = texto;
  return;
}

function verificarIntento() {
  let numeroUsuario = parseInt(document.getElementById("valorUsuario").value);

  if (numeroUsuario === numeroSecreto) {
    asignarTextoElemento("p",`Acertaste el número en ${intentos} ${intentos === 1 ? "intento" : "intentos"}`);
    document.getElementById('reiniciar').removeAttribute('disabled')
  } else {
    //El usuario no acertó
    if (numeroUsuario > numeroSecreto) {
      asignarTextoElemento("p", "El número secreto es menor");
    } else {
      asignarTextoElemento("p", "El número secreto es mayor");
    }
    intentos++;
    limpiarcaja();
  }
  return;
}

function limpiarcaja() {
  document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
  let numeroGenerado =  Math.floor(Math.random() * numeroMaximo) + 1;

  console.log(numeroGenerado);
  console.log(listaNumerosSorteados);
  //Siya sortemos todos los numeros
  if(listaNumerosSorteados.length == numeroMaximo){
    asignarTextoElemento('p', 'Ya se sortearon todos los números posibles')
  }else{

  //Si el numero generado esta incluido en la lista
  if(listaNumerosSorteados.includes(numeroGenerado)){
    return generarNumeroSecreto();
  }else {
    listaNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;
  }}
}

function condicionesIniciales(){
  asignarTextoElemento("h1", "Juego del número secreto");
  asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
  numeroSecreto = generarNumeroSecreto()
  intentos = 1;
  
}

function reiniciarJuego(){
  //limpiar caja
  limpiarcaja()
  //Indicar mensaje de intervalo de numeros
  //Generar el numero aleatorio
  //Inicializar el numero de interntos
  condicionesIniciales()
  //Desabilidar el boton de nuevo juego
  document.querySelector('#reiniciar').setAttribute('disabled', 'true')
}

condicionesIniciales()


