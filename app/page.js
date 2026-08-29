import Boton from "./components/Boton";

export default function Home() {
  return (
    <main>
      <div className="fondotitulo">
        <h1 className="titulo">🦭Valdi Aventuras🦭</h1>
        <p className="subtitulo">¡Diviértete y conoce lugares interesantes!</p>
      </div>
      
      <div align="center">
        {/* Pásale las props texto y ruta aquí: */}
        <Boton texto="Comenzar" ruta="/juego" />
        <Boton texto="Preguntas" ruta="/preguntas" />
        <Boton texto="Informacion" ruta="/informacion" />
      </div>
    </main>
  );
}