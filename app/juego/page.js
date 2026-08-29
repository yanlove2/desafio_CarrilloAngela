"use client";

import { useState } from "react";
import Boton from "../components/Boton";
import Tarjeta from "../components/tarjeta";
import { lugaresValdivia } from "../lugares";

export default function Juego() {

  const [lugarSeleccionado, setLugarSeleccionado] = useState(null);

  return (
    <main>
      <h1>Selecciona un lugar de Valdivia</h1>
      <p>Haz clic en una imagen para conocer su historia</p>
      <div className="contlugares">

        {lugaresValdivia.map((lugar) => (
          <div
            key={lugar.nombre}
            className="lugar"
            onClick={() => setLugarSeleccionado(lugar)}
          >

            <img
              className="imaglugar"
              src={lugar.imagen}
              alt={lugar.nombre}
            />

            <h2>{lugar.nombre}</h2>

          </div>
        ))}

      </div>

      <Tarjeta
        lugar={lugarSeleccionado}
        cerrar={() => setLugarSeleccionado(null)}
      />

      <Boton
        texto="Volver al Inicio"
        ruta="/"
      />

    </main>
  );
}