# IMS - Gastronomía Fullstack 

Sistema de gestión interna diseñado para optimizar el flujo de trabajo en locales gastronómicos. 

## ✨ Características Principales
* **Gestión de Pedidos:** Tablero interactivo con funcionalidad **Drag & Drop** nativa para mover pedidos entre estados (Pendiente, Cocina, Delivery).
* **Personalización de Marca:** Configuración dinámica de colores, logos y nombres de negocio mediante **Context API**.
* **Autenticación Segura:** Sistema de login para locales utilizando **NextAuth** y **Bcryptjs**.
* **Base de Datos Cloud:** Persistencia de datos en tiempo real con **MongoDB Atlas**.
* **Interfaz Moderna:** UI responsiva construida con **Tailwind CSS** y **Lucide React**.

## 🛠️ Tech Stack
* **Frontend:** React (Vite), TypeScript, Tailwind CSS.
* **Backend:** Node.js, Express.
* **Autenticación:** NextAuth.js.
* **Base de Datos:** MongoDB & Mongoose.
* **Despliegue:** Vercel (Serverless Functions).

## 🚀 Instalación y Uso
1. Clona el repositorio.
2. Instala las dependencias: `npm install`.
3. Configura tus variables de entorno en un archivo `.env`.
4. Ejecuta el script de semilla: `npx ts-node seed.ts`.
5. Inicia el modo desarrollo: `npm run dev`.