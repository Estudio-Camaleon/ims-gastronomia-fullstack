// seed.ts
// Ejecuta este script una sola vez para crear tu cuenta inicial en MongoDB
import { Business } from './src/models/Business';
import clientPromise from './src/lib/mongodb';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

async function seed() {
  try {
    // 1. Conectar a MongoDB a través de la URI definida en tu .env
    const uri = process.env.MONGODB_URI;
    if (!uri) throw new Error("Por favor, define MONGODB_URI en tu archivo .env");
    
    await mongoose.connect(uri);
    console.log("Conexión a MongoDB establecida para el sembrado...");

    // 2. Encriptar la contraseña de acceso 
    const hashedPassword = await bcrypt.hash("admin123", 10); // Esta será tu contraseña de prueba

    // 3. Definir la estructura del primer local con su configuración inicial 
    const firstBusiness = {
      email: "admin@test.com",
      password: hashedPassword,
      config: {
        businessName: "IMS",
        primaryColor: "#ff721e", // Tu naranja de marca [cite: 1048]
        darkMode: false,
        address: "Marcos Paz 1277",
        phone: "3815 56-5060"
      }
    };

    // 4. Limpiar datos previos (opcional) e insertar el nuevo local
    await Business.deleteMany({ email: firstBusiness.email });
    const businessCreated = await Business.create(firstBusiness);

    console.log("-----------------------------------------");
    console.log("¡Local de prueba creado exitosamente! ");
    console.log(`Email: ${businessCreated.email}`);
    console.log("Password: admin123");
    console.log("-----------------------------------------");

  } catch (error) {
    console.error("Error durante el proceso de seed:", error);
  } finally {
    // Cerrar la conexión para que el script termine
    await mongoose.disconnect();
    process.exit();
  }
}

// Ejecutar la función
seed();