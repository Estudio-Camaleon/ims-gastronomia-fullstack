import mongoose from "mongoose";

const BusinessSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Se guardará encriptada
  config: {
    businessName: { type: String, default: "IMS" },
    primaryColor: { type: String, default: "#ff721e" }, // Tu naranja oficial
    darkMode: { type: Boolean, default: false },
    address: { type: String, default: "" },
    phone: { type: String, default: "" },
  },
  createdAt: { type: Date, default: Date.now },
});

// Evita que Mongoose cree el modelo varias veces en desarrollo
export const Business =
  mongoose.models.Business || mongoose.model("Business", BusinessSchema);
