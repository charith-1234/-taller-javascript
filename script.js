let titulo = document.getElementById("titulo");
titulo.textContent = "Hola desde JS";


let parrafo = document.getElementById("parrafo")
parrafo.style.color = "red";
parrafo.style.fontSize = "20px";

let boton =document.getElementById("miBoton");
boton.addEventListener("click",() => {
	alert("¡Boton presionado");
})

let btnSaludar = document.getElementById("btnSaludar");
let inputNombre = document.getElementById("nombre");
let h2Saludar = document.getElementById("saludar")

btnSaludar.addEventListener("click",() => {
	nombre = inputNombre.value;
	h2Saludar.textContent = "Hola" + nombre + "!";

});

let parrafoContar = document.getElementById("parrafoContar")
let btnContar = document.getElementById("btnContar")
let contadorClick= 0;

btnContar.addEventListener("click", () => {
	contadorClick++;

	parrafoContar.textContent = "click" + contadorClick;

});

let input = document.getElementById ("texto");
let button = document.getElementById ("btnAgregar");
let lista = document.getElementById ("milista");


button.addEventListener("click",() => {
	let texto = input.value.trim();
if (texto !== ''){
	let li = document.createElement("li");
	li.textContent = texto;
	lista.appendChild(li);
	input.value ='';
}
});

let imagen = document.getElementById("imagen")
let botonImg = document.getElementById("cambiar")
botonImg.addEventListener("click",() =>{ 






















