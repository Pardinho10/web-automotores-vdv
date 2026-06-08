# 📚 Guía de Estudio: Web Automotores VYV

Esta guía ha sido diseñada para complementar el código comentado del proyecto. Utiliza este documento para repasar los conceptos teóricos que suelen evaluarse en exámenes de Desarrollo Frontend.

---

## 🛠️ 1. Glosario de Conceptos Clave

### HTML (Estructura y Semántica)
- **Semántica HTML5**: Uso de etiquetas que describen su significado (`<header>`, `<main>`, `<footer>`, `<article>`, `<section>`) en lugar de contenedores genéricos (`<div>`). Mejora el SEO y la accesibilidad.
- **Atributos ARIA**: (`aria-label`, `role`) Atributos que proporcionan información adicional a los lectores de pantalla para usuarios con discapacidad visual.
- **Anclas (`#`)**: Enlaces que dirigen a un elemento con un `id` específico dentro de la misma página.
- **Input Checkbox Trick**: Técnica de CSS/HTML para crear menús hamburguesa sin JS, usando el estado `:checked` de un checkbox oculto.

### CSS (Estilos y Layout)
- **Variables CSS (`:root`)**: Propiedades personalizadas que permiten almacenar valores (como colores) para reutilizarlos y cambiarlos globalmente de forma sencilla.
- **Box Model (Modelo de Caja)**: Concepto que define que cada elemento es una caja compuesta por: `content` $\rightarrow$ `padding` $\rightarrow$ `border` $\rightarrow$ `margin`.
- **`box-sizing: border-box`**: Propiedad que hace que el padding y el borde no sumen ancho extra al elemento, facilitando el cálculo de dimensiones.
- **Flexbox**: Modelo de diseño unidimensional.
    - `display: flex`: Convierte al contenedor en flex.
    - `justify-content`: Alinea elementos en el **eje principal** (horizontal por defecto).
    - `align-items`: Alinea elementos en el **eje cruzado** (vertical por defecto).
    - `flex-direction`: Cambia la orientación de los hijos (fila o columna).
- **Posicionamiento**:
    - `static`: Posición por defecto.
    - `relative`: Posicionado respecto a sí mismo; sirve de ancla para hijos absolutos.
    - `absolute`: Posicionado respecto al ancestro más cercano que no sea `static`.
    - `fixed`: Posicionado respecto a la ventana del navegador (no se mueve al hacer scroll).
- **Media Queries**: Reglas que aplican estilos solo si se cumple una condición (ej: `max-width: 767px`), base del **Diseño Responsivo**.

### JavaScript (Lógica y DOM)
- **DOM (Document Object Model)**: Representación en árbol del HTML que JS puede manipular.
- **`DOMContentLoaded`**: Evento que indica que el HTML ha sido cargado, permitiendo manipular los elementos sin errores.
- **Manipulación de Clases**: Uso de `classList.add()` y `classList.remove()` para cambiar la apariencia de un elemento dinámicamente.
- **`setInterval` / `clearInterval`**: Funciones para ejecutar código repetidamente cada cierto tiempo y detener dicha ejecución.

---

## 🧠 2. Preguntas Tipo Examen (Autoevaluación)

### Pregunta 1: ¿Cuál es la diferencia entre `position: absolute` y `position: fixed`?
**Respuesta:** `absolute` posiciona el elemento respecto a su ancestro más cercano con posición `relative`, `absolute` o `fixed`. Si no hay ninguno, lo hace respecto al cuerpo de la página. `fixed` posiciona el elemento siempre respecto a la ventana del navegador (viewport), por lo que permanece visible aunque el usuario haga scroll.

### Pregunta 2: ¿Para qué sirve la propiedad `object-fit: cover` en una imagen?
**Respuesta:** Sirve para que la imagen llene completamente el contenedor asignado sin deformarse (sin estirarse), recortando las partes sobrantes si es necesario.

### Pregunta 3: En Flexbox, ¿qué diferencia hay entre `justify-content: center` y `align-items: center`?
**Respuesta:** `justify-content` centra los elementos en el eje principal (si `flex-direction` es `row`, los centra horizontalmente). `align-items` los centra en el eje contrario o cruzado (si `flex-direction` es `row`, los centra verticalmente).

### Pregunta 4: ¿Por qué es importante usar etiquetas semánticas como `<main>` o `<article>` en lugar de muchos `<div>`?
**Respuesta:** Por dos razones principales: 
1. **Accesibilidad**: Los lectores de pantalla pueden navegar la página más fácilmente.
2. **SEO**: Los motores de búsqueda (Google) entienden mejor qué partes de la página son las más importantes.

### Pregunta 5: ¿Qué sucede si no utilizamos `DOMContentLoaded` al intentar seleccionar un elemento del HTML con JS?
**Respuesta:** Si el script se ejecuta antes de que el navegador haya leído el HTML, `getElementById` devolverá `null`, y cualquier intento de manipular ese elemento provocará un error de ejecución (`TypeError`).

---

## 🚀 3. Tips Finales para el Examen
1. **Cuidado con el Box Model**: Recuerda que si no usas `border-box`, el padding "empuja" el ancho del elemento hacia afuera.
2. **Z-Index**: Recuerda que el `z-index` solo funciona en elementos que tengan una posición distinta a `static` (relative, absolute, fixed).
3. **Responsive**: Siempre piensa en el flujo: ¿Cómo pasa de `flex-direction: row` (Desktop) a `flex-direction: column` (Mobile)?
