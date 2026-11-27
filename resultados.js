let correctas = localStorage.getItem("correctas");
let incorrectas = localStorage.getItem("incorrectas");
let contenedor = document.querySelector('.contenedor3');

contenedor.style.textAlign = "center";
let img = document.createElement('img');
document.getElementById("correctas").textContent =
"Respuestas correctas: " + correctas;

document.getElementById("incorrectas").textContent =
"Respuestas incorrectas: " + incorrectas;
