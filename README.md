##  Trivia Millonaria 🎮

Proyecto de **segunda entrega** del curso de JavaScript (Coderhouse - Comisión 96015).  
Se trata de una trivia interactiva sobre River Plate, desarrollada con **HTML, CSS y JavaScript**, que utiliza el **DOM**, **eventos** y **LocalStorage** para la persistencia de datos.

---

## 📂 Estructura del proyecto

---

## 🚀 Funcionalidades

- **Menú principal** con botones para:
  - Jugar la trivia completa.
  - Responder una pregunta al azar.
  - Ver el ranking de puntajes.
  - Reiniciar los puntajes.

- **Trivia completa**:
  - Se muestran las preguntas una por una.
  - Feedback inmediato: cada respuesta indica si fue correcta o incorrecta.
  - Al finalizar, aparece un `alert` con el puntaje y la posición en el ranking.

- **Pregunta al azar**:
  - Permite responder una sola pregunta sin finalizar la trivia completa.
  - Actualiza puntajes y ranking, pero no muestra el `alert` final.

- **Ranking**:
  - Se renderiza en pantalla y también se muestra en un `alert` cuando se solicita.
  - Los puntajes se ordenan automáticamente de mayor a menor.

- **Persistencia con LocalStorage**:
  - Los puntajes de los jugadores se guardan y se mantienen entre sesiones.

- **Estilos visuales**:
  - Botones estilizados con hover.
  - Feedback visual: respuestas correctas en verde, incorrectas en rojo.

---

## 🛠️ Tecnologías utilizadas

- **HTML5** para la estructura.
- **CSS3** para los estilos y feedback visual.
- **JavaScript (ES6)** para la lógica, manejo del DOM, eventos y LocalStorage.

---

## 📌 Autor

**Emanuel Rinaldi**  
Comisión 96015 - Curso de JavaScript (Coderhouse)

---