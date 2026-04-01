function Pregunta(id, texto, opciones, correcta) {
  this.id = id;
  this.texto = texto;
  this.opciones = opciones;
  this.correcta = correcta;
  this.respondida = false;
}

function Jugador(id, nombre) {
  this.id = id;
  this.nombre = nombre;
  this.puntaje = 0;
}

const preguntas = [
  new Pregunta("p01", "¿En qué año River ganó la Libertadores en Madrid?", ["2000","2004","2018","2015"], "2018"),
  new Pregunta("p02", "¿En qué año se fundó River Plate?", ["1924","1895","1901","1907"], "1901"),
  new Pregunta("p03", "¿En qué año ganó River su primera Copa Libertadores?", ["1960","1975","1996","1986"], "1986"),
  new Pregunta("p04", "¿Qué equipo fue rival en la final de la Sudamericana 2014?", ["Atlético Nacional","Santos","Atlético Mineiro","Peñarol"], "Atlético Nacional"),
  new Pregunta("p05", "¿Quién es el goleador histórico del club?", ["Gabriel Batistuta","El Charro Moreno","Ángel Labruna","Rafael Santos Borré"], "Ángel Labruna")
];

let jugadores = JSON.parse(localStorage.getItem("jugadores")) || [
  new Jugador("j01","vos"),
  new Jugador("j02","juan"),
  new Jugador("j03","maria"),
  new Jugador("j04","pedro")
];

let indiceActual = 0;
let modoTriviaCompleta = false;

function renderPregunta(p) {
  const divPregunta = document.getElementById("pregunta");
  const divOpciones = document.getElementById("opciones");
  const divResultado = document.getElementById("resultado");

  divPregunta.textContent = p.texto;
  divOpciones.innerHTML = "";
  divResultado.textContent = "";
  divResultado.className = "";

  p.opciones.forEach(op => {
    const btn = document.createElement("button");
    btn.textContent = op;
    btn.addEventListener("click", () => verificarRespuesta(p, op));
    divOpciones.appendChild(btn);
  });
}

function verificarRespuesta(p, respuesta) {
  const divResultado = document.getElementById("resultado");
  if (respuesta === p.correcta) {
    divResultado.textContent = "¡Correcta!";
    divResultado.className = "correcto";
    jugadores.find(j => j.nombre === "vos").puntaje += 3;
  } else {
    divResultado.textContent = "Incorrecta. La respuesta era: " + p.correcta;
    divResultado.className = "incorrecto";
    jugadores.find(j => j.nombre === "vos").puntaje--;
  }

  jugadores.forEach(j => {
    if (j.nombre !== "vos") {
      j.puntaje += Math.floor(Math.random() * 3) - 1;
    }
  });

  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  renderRanking();

  const divOpciones = document.getElementById("opciones");
  divOpciones.innerHTML = "";

  if (modoTriviaCompleta) {
    const btnNext = document.createElement("button");
    btnNext.textContent = "Siguiente";
    btnNext.addEventListener("click", () => avanzarTrivia());
    divOpciones.appendChild(btnNext);
  }
}

function avanzarTrivia() {
  indiceActual++;
  if (indiceActual < preguntas.length) {
    renderPregunta(preguntas[indiceActual]);
  } else {
    jugadores.sort((a,b) => b.puntaje - a.puntaje);
    const posicion = jugadores.findIndex(j => j.nombre === "vos") + 1;
    alert(`Terminaste la trivia.\nTu puntaje es ${jugadores.find(j => j.nombre === "vos").puntaje}.\nQuedaste en la posición ${posicion} del ranking.`);
    modoTriviaCompleta = false;
  }
}

function renderRanking() {
  jugadores.sort((a,b) => b.puntaje - a.puntaje);
  const divRanking = document.getElementById("ranking");
  divRanking.innerHTML = "<h3>Ranking</h3>";
  jugadores.forEach((j,i) => {
    divRanking.innerHTML += `${i+1}. ${j.nombre}: ${j.puntaje}<br>`;
  });
}

function mostrarRanking() {
  jugadores.sort((a,b) => b.puntaje - a.puntaje);
  let mensaje = "Ranking:\n";
  jugadores.forEach((j,i) => {
    mensaje += `${i+1}. ${j.nombre}: ${j.puntaje}\n`;
  });
  alert(mensaje);
}

function resetPuntajes() {
  jugadores.forEach(j => j.puntaje = 0);
  localStorage.setItem("jugadores", JSON.stringify(jugadores));
  renderRanking();
}

document.getElementById("btnJugar").addEventListener("click", () => {
  indiceActual = 0;
  modoTriviaCompleta = true;
  renderPregunta(preguntas[indiceActual]);
});

document.getElementById("btnAzar").addEventListener("click", () => {
  modoTriviaCompleta = false;
  const indice = Math.floor(Math.random() * preguntas.length);
  renderPregunta(preguntas[indice]);
});

document.getElementById("btnRanking").addEventListener("click", mostrarRanking);

document.getElementById("btnReset").addEventListener("click", resetPuntajes);

renderRanking();