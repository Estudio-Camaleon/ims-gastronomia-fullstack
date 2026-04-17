import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import NextAuth from "next-auth";
import { authOptions } from "../../src/lib/authOptions"; // Asegúrate de que esta ruta sea correcta
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

// 1. Configuración de CORS dinámica
// En producción, Vercel usa el mismo dominio, pero esto previene bloqueos en local
app.use(
  cors({
    origin:
      process.env.NODE_ENV === "production"
        ? true // En producción permite el mismo origen
        : "http://localhost:5173", // En local permite tu Vite
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 2. Ruta de NextAuth
// Esta ruta procesa el login, logout y la sesión
app.all("/api/auth/*", (req, res) => {
  // @ts-ignore
  return NextAuth(req, res, authOptions);
});

// 3. Ruta de prueba (Health Check)
app.get("/api/health", (req, res) => {
  res.json({
    status: "online",
    message: "Servidor IMS conectado correctamente",
    env: process.env.NODE_ENV,
  });
});

// 4. Lógica para correr en Local vs Vercel
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Servidor Local en: http://localhost:${PORT}`);
  });
}

// 5. EXPORTACIÓN FUNDAMENTAL PARA VERCEL
export default app;
