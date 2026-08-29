"use client";

import { useState } from "react";
import Boton from "../components/Boton";
import { preguntas } from "../preguntas";

export default function Preguntas() {
  const [i, seti] = useState(0);
  const [buenas, setBuenas] = useState(0);

  const preguntaActual = preguntas[i];

  function responder(indice) {
    if (indice === preguntaActual.correcta) {
      setBuenas(buenas + 1);
    }

    seti(i + 1);
  }

  if (i === preguntas.length) {
    return (
      <main>
        <h1>Resultado</h1>

        <p>Buenas: {buenas}</p>
        <p>Malas: {preguntas.length - buenas}</p>

        <Boton texto="Regresar" ruta="/" />
      </main>
    );
  }



  return (
    <main>
      <h1>¡¡Sección de Preguntas!!</h1>

      <h2>{preguntaActual.pregunta}</h2>

      {preguntaActual.opciones.map((opcion, indice) => (
        <button
          key={indice}
          onClick={() => responder(indice)}
        >
          {opcion}
        </button>
      ))}

      <br />

      <Boton texto="Regresar" ruta="/" />
    </main>
  );
}