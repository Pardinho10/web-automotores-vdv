/* 
   TEORÍA: EL EVENTO DOMCONTENTLOADED
   Este evento se dispara cuando el documento HTML ha sido completamente cargado y parseado, 
   sin esperar a que terminen de cargar imágenes o hojas de estilo. 
   Es la forma más segura de ejecutar JS que manipula el DOM para evitar errores de "elemento null".
*/
document.addEventListener("DOMContentLoaded", function () {
      
      /* 
         TEORÍA: SELECCIÓN DE ELEMENTOS (DOM SELECTORS)
         - getElementById: Selecciona un único elemento mediante su ID único. Es el método más rápido.
         - querySelectorAll: Selecciona todos los elementos que coincidan con un selector CSS y los devuelve en una NodeList.
         - querySelector: Selecciona solo el primer elemento que coincida con el selector CSS.
      */
      const carrusel = document.getElementById("miCarrusel"); // Contenedor principal del carrusel
      const items = carrusel.querySelectorAll(".carrusel-item"); // Todas las diapositivas (imágenes)
      const prevButton = carrusel.querySelector(".carrusel-prev"); // Botón de retroceso
      const nextButton = carrusel.querySelector(".carrusel-next"); // Botón de avance
      
      let currentIndex = 0; // Variable de estado para saber qué imagen se muestra
      const intervalTime = 5000; // Tiempo de espera para el auto-avance (5 segundos)
      let carruselInterval; // Variable para almacenar la referencia del temporizador

      /* 
         TEORÍA: LÓGICA DE ESTADOS Y CLASES
         El JS no mueve las imágenes físicamente, sino que cambia la "clase" del elemento.
         El CSS se encarga de que la clase '.activo' tenga opacity: 1 y las demás opacity: 0.
      */
      function showItem(index) {
        items[currentIndex].classList.remove("activo"); // Quita la visibilidad a la imagen actual
        
        // LÓGICA DE CICLO (Loop)
        // Si el índice supera el límite, vuelve al inicio (0)
        if (index >= items.length) {
          currentIndex = 0;
        } 
        // Si el índice es menor a 0, va a la última imagen
        else if (index < 0) {
          currentIndex = items.length - 1;
        } 
        // Si está dentro del rango, actualiza al nuevo índice
        else {
          currentIndex = index;
        }
        
        items[currentIndex].classList.add("activo"); // Muestra la nueva imagen
      }

      /* 
         TEORÍA: ABSTRACCIÓN de FUNCIONES
         La función 'move' simplifica la acción de cambiar de slide, 
         permitiendo que tanto los botones como el auto-avance usen la misma lógica.
      */
      function move(direction) {
        let newIndex = currentIndex; // Copia el índice actual
        if (direction === "next") {
          newIndex++; // Incrementa para avanzar
        } else if (direction === "prev") {
          newIndex--; // Decrementa para retroceder
        }
        showItem(newIndex); // Aplica el cambio de imagen
        resetInterval(); // Reinicia el temporizador para que no cambie la imagen justo después de un clic
      }

      /* 
         TEORÍA: TEMPORIZADORES (TIMERS)
         - setInterval: Ejecuta una función repetidamente cada X milisegundos.
         - clearInterval: Detiene el temporizador usando su referencia.
      */
      function startInterval() {
        carruselInterval = setInterval(function () {
          move("next"); // Ejecuta el avance automático
        }, intervalTime);
      }

      function resetInterval() {
        clearInterval(carruselInterval); // Detiene el reloj actual
        startInterval(); // Inicia uno nuevo desde cero
      }

      /* 
         TEORÍA: MANEJO de EVENTOS (EVENT LISTENERS)
         Permiten que el código reaccione a interacciones del usuario (clics, teclado, etc.).
      */
      prevButton.addEventListener("click", function () {
        move("prev"); // Llama a la función move con dirección 'prev'
      });

      nextButton.addEventListener("click", function () {
        move("next"); // Llama a la función move con dirección 'next'
      });

      // Iniciar el ciclo automático al cargar la página
      startInterval();
    });