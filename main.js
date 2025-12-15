// VARIABLES
const url = "https://opentdb.com/api.php?amount=10&type=multiple";

const pregunta = document.getElementById("pregunta");
const categoria = document.getElementById("categoria");
const opciones = document.querySelector(".cuerpo-quiz");
const btnSiguiente = document.getElementById("btn-siguiente");
const btnReiniciar = document.getElementById("btn-reiniciar");

let datosPreguntas = [];
let preguntaActual = 0;
let respuestaCorrectaSeleccionada = false;

// FUNCIONES
// Función para decodificar entidades HTML
function decodeHTML(html) {
  const txt = document.createElement("textarea");
  txt.innerHTML = html;
  return txt.value;
}

// Función para obtener los datos de la API
async function getPreguntas() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    datosPreguntas = data.results;
    // Reiniciar el índice
    preguntaActual = 0;
    // Mostrar el botón siguiente
    btnSiguiente.style.display = "block";
    // Ocultar el botón reiniciar
    btnReiniciar.style.display = "none";
    getOpciones(preguntaActual);
  } catch (error) {
    console.error(error);
  }
}

function getOpciones(index) {
  // Límite de la función para generar 10 preguntas
  if (
    !datosPreguntas ||
    datosPreguntas.length === 0 ||
    index >= datosPreguntas.length
  ) {
    console.error("No se encontraron preguntas en la respuesta de la API.");
    return;
  }

  const preguntaData = datosPreguntas[index];
  const respuestaCorrecta = preguntaData.correct_answer;
  const respuestasIncorrectas = preguntaData.incorrect_answers;

  // Decodificación de las categorías
  categoria.innerHTML =
    `<p style='text-align:center; color: #4361ee;'>Genre: </p>` +
    decodeHTML(preguntaData.category);

  // Decodificación de las preguntas
  pregunta.textContent = decodeHTML(preguntaData.question);

  /* Array que recorre y muestra todas las opciones, tanto la
  respuesta correcta como las respuestas incorrectas */
  let listaOpciones = [respuestaCorrecta, ...respuestasIncorrectas];
  listaOpciones = listaOpciones.sort(() => Math.random() - 0.5);

  const botones = opciones.querySelectorAll("button");

  botones.forEach((boton) => {
    boton.style.backgroundColor = "#f8f9fa";
    boton.disabled = false;
  });

  respuestaCorrectaSeleccionada = false;

  // Recorrido de cada uno de los botones (opciones) a elegir
  listaOpciones.forEach((opcion, index) => {
    if (botones[index]) {
      botones[index].textContent = decodeHTML(opcion);

      botones[index].addEventListener("click", () => {
        // Resultado obtenido para la respuesta correcta
        if (botones[index].textContent === decodeHTML(respuestaCorrecta)) {
          botones[index].style.backgroundColor = "#80ed99";
          respuestaCorrectaSeleccionada = true;

          // Deshabilitar la opción incorrecta una vez elegida la correcta
          botones.forEach((btn, i) => {
            if (i !== index) {
              btn.disabled = true;
            }
          });

          // Resultado obtenido para las respuestas incorrectas
        } else {
          botones[index].style.backgroundColor = "#ff5a5f";
          respuestaCorrectaSeleccionada = false;
        }
      });
    }
  });
}

// EVENT LISTENERS
// Mostrar siguiente pregunta
btnSiguiente.addEventListener("click", () => {
  if (respuestaCorrectaSeleccionada) {
    // Solo proceder si la respuesta es correcta
    preguntaActual++;
    if (preguntaActual < datosPreguntas.length) {
      getOpciones(preguntaActual);
    } else {
      console.log("No hay más preguntas");
      // Ocultar el botón siguiente
      btnSiguiente.style.display = "none";
      // Mostrar el botón reiniciar
      btnReiniciar.style.display = "block";
    }
  }
});

// Cargar nuevas preguntas de la API
btnReiniciar.addEventListener("click", () => {
  getPreguntas();
});

getPreguntas();
