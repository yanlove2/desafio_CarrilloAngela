import Boton from "../components/Boton";

export default function informacionJuego() {
  return (
    <main style={{ padding: '40px', textAlign: 'center' }}>
      <h1>¿En que consiste esta aplicación? </h1>
      <p>Esta app está hecha para la promoción de la ciudad de Valdivia. Busca, a través de un videojuego, 
        mostrar algunas estructuras y lugares importantes de la ciudad, para que los usuarios puedan conocer
         un poco más sobre ellos de una forma entretenida e interactiva. Al seleccionar un lugar, se mostrará 
         un pequeño resumen con información sobre este y luego se realizarán un par de preguntas relacionadas 
         con lo aprendido. Cada respuesta correcta entregará cierto puntaje al usuario, permitiendo que pueda 
         avanzar mientras aprende sobre distintos lugares de Valdivia.

      </p>
      <div align="center">
        <Boton texto="regresar" ruta="/" />
      </div>
    </main>
  );
}