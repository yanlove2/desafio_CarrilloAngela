"use client";

export default function Tarjeta({ lugar, cerrar }) {
  if (!lugar) {
    return null;
  }

  return (
    <div className="fondoTarjeta">
      <div className="tarjeta">
        <h2>{lugar.nombre}</h2>

        <a
          href={lugar.ubicacion}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ubicación del lugar
        </a>

        <img
          src={lugar.imagen}
          alt={lugar.nombre}
          className="imagenTarjeta"
        />

        <p>{lugar.descripcion}</p>

        <button onClick={cerrar}>
          Cerrar
        </button>
      </div>
    </div>
  );
}