// Ejemplo 1 Cambio del color con el evento Mouseover

// Seleccionamos los elementos del DOM
const opciones = document.querySelectorAll(".opcion");
const temaActual = document.querySelector("#temaActual");

// A cada opcion le agregamos un evento mouseover
opciones.forEach(function (opcion) {
  opcion.addEventListener("mouseover", function () {
    // Revisa si el mouse esta sobre la opcion "oscuro"
    const esOscuro = opcion.dataset.tema === "oscuro";

    // Cambia el tema de la pagina
    document.body.classList.toggle("tema-oscuro", esOscuro);
    document.body.classList.toggle("tema-claro", !esOscuro);

    // Marca solo la opcion actual como activa
    opciones.forEach(function (otra) {
      otra.classList.toggle("activa", otra === opcion);
    });

    //  Cambia el texto del tema actual
    if (esOscuro) {
      temaActual.textContent = "oscuro";
    } else {
      temaActual.textContent = "claro";
    }
  });
});



// Ejemplo 2: Validacion de formulario con el evento SUBMIT

// 1. Selecciona el formulario, los campos y mensajes de error
const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const clave = document.getElementById("clave");
const errorNombre = document.getElementById("errorNombre");
const errorCorreo = document.getElementById("errorCorreo");
const errorClave = document.getElementById("errorClave");
const resultado = document.getElementById("resultado");

// Muestra un error 
function mostrarError(campo, error, mensaje) {
  error.textContent = mensaje;
  campo.style.borderColor = "#d32f2f";
}

// Marca el campo como correcto
function marcarCorrecto(campo, error) {
  error.textContent = "";
  campo.style.borderColor = "#2e7d32";
}

// Escucha el evento submit del formulario
formulario.addEventListener("submit", function (evento) {
  // Evita que la pagina se recargue al enviar
  evento.preventDefault();

  let valido = true;

  //  Revisa cada campo
  if (nombre.value.trim().length < 3) {
    mostrarError(nombre, errorNombre, "El nombre debe tener al menos 3 letras.");
    valido = false;
  } else {
    marcarCorrecto(nombre, errorNombre);
  }

  const patronCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!patronCorreo.test(correo.value.trim())) {
    mostrarError(correo, errorCorreo, "Escribe un correo válido (ej. ana@mail.com).");
    valido = false;
  } else {
    marcarCorrecto(correo, errorCorreo);
  }

  if (clave.value.length < 8) {
    mostrarError(clave, errorClave, "La contraseña debe tener al menos 8 caracteres.");
    valido = false;
  } else {
    marcarCorrecto(clave, errorClave);
  }

  //  Si todo esta bien,  se muestra el mensaje de éxito
  if (valido) {
    resultado.textContent = "¡Registro exitoso, " + nombre.value.trim() + "!";
    resultado.style.display = "block";
  } else {
    resultado.style.display = "none";
  }
});



//Ejemplo 3 Lista dinamica de tareas (agregar y eliminar elementos del DOM)

// Selecciona los elementos del DOM
const tareaNueva = document.getElementById("tareaNueva");
const botonAgregar = document.getElementById("botonAgregar");
const listaTareas = document.getElementById("listaTareas");
const mensajeTarea = document.getElementById("mensajeTarea");

// Crea una tarea y la agrega a la lista
function agregarTarea() {
  const texto = tareaNueva.value.trim();

  // Si el campo esta vacio, no agrega nada
  if (texto === "") {
    mensajeTarea.textContent = "Escribe una tarea antes de agregarla.";
    return;
  }
  mensajeTarea.textContent = "";

  // Crea los elementos: <li>, <span> y el boton eliminar
  const item = document.createElement("li");

  const textoTarea = document.createElement("span");
  textoTarea.textContent = texto;

  const botonEliminar = document.createElement("button");
  botonEliminar.type = "button";
  botonEliminar.textContent = "Eliminar";

  // Al hacer clic, se elimina esta tarea de la lista
  botonEliminar.addEventListener("click", function () {
    item.remove();
  });

  // Arma la tarea y la agrega a la lista
  item.appendChild(textoTarea);
  item.appendChild(botonEliminar);
  listaTareas.appendChild(item);

  // Limpia el campo y vuelve a enfocarlo
  tareaNueva.value = "";
  tareaNueva.focus();
}

// Agrega con el clic del boton
botonAgregar.addEventListener("click", agregarTarea);

// Tambien agrega al presionar Enter
tareaNueva.addEventListener("keydown", function (evento) {
  if (evento.key === "Enter") {
    agregarTarea();
  }
});

