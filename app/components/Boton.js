import Link from "next/link";

export default function Boton({ texto, ruta }) {
  return (
    <Link href={ruta}>
      <button
        style={{
          backgroundColor: "#254a79",
          color: "white",
          padding: "12px 24px",
          borderRadius: "12px",
          fontSize: "18px",
          cursor: "pointer",
          marginTop: "15px",
          display: "block",
          width: "220px"
        }}
      >
        {texto}
      </button>
    </Link>
  );
}