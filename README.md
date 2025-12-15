
# Trivia

Este proyecto es una aplicación web de trivia interactiva en inglés que permite a los usuarios responder preguntas de opción múltiple obtenidas de una API externa. La aplicación está construida con HTML, CSS y JavaScript, y utiliza la API de Open Trivia Database para obtener preguntas aleatorias. El objetivo es responder correctamente para avanzar a la siguiente pregunta; de lo contrario, no se puede proceder.

La aplicación utiliza un diseño responsivo y centrado, con un esquema de colores suaves en tonos púrpura y gris claro para una experiencia visual agradable.


## Autores

- [cmarcoez](https://www.github.com/cmarcoez)


## Características

- Preguntas dinámicas: Obtiene 10 preguntas aleatorias de trivia desde la API de Open Trivia Database.
- Categorías: Cada pregunta incluye una categoría (género) que se muestra en la interfaz.
- Opciones múltiples: Cada pregunta tiene 4 opciones, incluyendo una respuesta correcta y tres incorrectas, ordenadas aleatoriamente.
- Validación de respuestas: Solo se puede avanzar a la siguiente pregunta si se selecciona la respuesta correcta. Las respuestas incorrectas se marcan en rojo, y la correcta en verde.
- Decodificación de entidades HTML: Maneja entidades HTML en preguntas y respuestas para una visualización adecuada.
- Reinicio del juego: Al finalizar las 10 preguntas, se puede reiniciar el juego para cargar una nueva tanda de preguntas.
- Interfaz simple: Diseño básico con botones para opciones, siguiente y reiniciar.

## Uso

- Al cargar la página, la aplicación automáticamente obtiene 10 preguntas de la API y muestra la primera.
- Lee la pregunta y la categoría.
- Haz clic en una de las 4 opciones:
Si es correcta, se marca en verde y se deshabilitan las demás opciones.
Si es incorrecta, se marca en rojo.

- Si la respuesta es correcta, haz clic en el botón "Next" para pasar a la siguiente pregunta.
- Una vez completadas las 10 preguntas, haz clic en "Start Again" para reiniciar y cargar nuevas preguntas.

##  Tecnologías utilizadas

- HTML: Estructura de la aplicación web.
- CSS: Estilos para la interfaz.
- JavaScript: Obteneción de datos de la API, manejo de eventos y actualización la UI.
- API: Open Trivia Database (https://opentdb.com/api.php) para las preguntas de trivia.

##  API utilizada

- Open Trivia Database: Proporciona preguntas de trivia gratuitas.

URL: https://opentdb.com/api.php?amount=10&type=multiple
 - Existen varios parámetros, pero yo he utilizado los siguientes:
   ``amount=10 (número de preguntas (10) ), type=multiple (tipo de opción (múltiple) ).``

##  Notas

- Necesitas una conexión a internet para obtener preguntas de la API.
- Si hay errores en la carga de datos, estos se muestran en la consola del navegador.
## Instalación

Clona este proyecto:

```bash
  $ git clone https://github.com/cmarcoez/Trivia.git
```
- Abre el archivo index.html en un navegador web que soporte JavaScript y fetch API.
    
