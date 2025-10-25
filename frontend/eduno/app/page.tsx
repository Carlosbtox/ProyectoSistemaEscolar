"use client";
import { useEffect, useState } from "react";

export default function HomePage() {
  const [estudiantes, setEstudiantes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/api/estudiantes")
      .then((res) => res.json())
      .then((data) => setEstudiantes(data))
      .catch((err) => console.error("Error al conectar con el backend:", err));
  }, []);

  return (
    <main style={{ padding: "20px" }}>
      <h1>Sistema Escolar EDUNO</h1>
      <h2>Lista de Estudiantes</h2>
      <ul>
        {estudiantes.map((e) => (
          <li key={e.id}>
            {e.nombre} — {e.grado}
          </li>
        ))}
      </ul>
    </main>
  );
}
