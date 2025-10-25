// backend/index.js

import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// 👇 Permite que el frontend (Next.js) haga peticiones al backend
app.use(cors({ origin: ["http://localhost:3000", "http://localhost:3001"] }));
app.use(express.json());

// ✅ Ruta raíz para probar que el servidor funciona
app.get("/", (req, res) => {
  res.send("Servidor Eduno funcionando ✅");
});

// 🧠 4️⃣ API de prueba: lista de estudiantes
app.get("/api/estudiantes", (req, res) => {
  res.json([
    { id: 1, nombre: "Carlos Rodríguez", grado: "10°" },
    { id: 2, nombre: "María López", grado: "9°" }
  ]);
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Servidor Eduno escuchando en http://localhost:${PORT}`);
});
