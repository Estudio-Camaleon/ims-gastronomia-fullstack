import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

interface Settings {
  businessName: string;
  primaryColor: string;
  darkMode: boolean;
  address: string;
  phone: string;
}

interface SettingsContextType {
  settings: Settings;
  updateSettings: (newSettings: Partial<Settings>) => Promise<void>;
}

const SettingsContext = createContext<SettingsContextType | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  
  // Estado inicial con la paleta de colores oficial (Naranja #ff721e y Fondo #f1eace)
  const [settings, setSettings] = useState<Settings>({
    businessName: "IMS",
    primaryColor: "#ff721e", // [cite: 404]
    darkMode: false,
    address: "Marcos Paz 1277",
    phone: "3815 56-5060"
  });

  // 1. Cargar configuraciones del usuario desde MongoDB al iniciar sesión
  useEffect(() => {
    if (user && user.config) {
      setSettings(prev => ({
        ...prev,
        ...user.config,
        businessName: user.businessName || prev.businessName
      }));
    }
  }, [user]);

  // 2. Efecto para aplicar cambios visuales "de verdad" en el DOM
  useEffect(() => {
    // Aplica el color primario a la variable CSS global 
    document.documentElement.style.setProperty('--primary', settings.primaryColor);
    
    // Control real del Modo Oscuro añadiendo/quitando la clase al root [cite: 14]
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings]);

  // 3. Función para guardar cambios en el Backend (MongoDB)
  const updateSettings = async (newSettings: Partial<Settings>) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);

    if (user?.id) {
      try {
        await fetch(`http://localhost:5000/api/business/${user.id}/config`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updated)
        });
      } catch (error) {
        console.error("Error al guardar en MongoDB:", error);
      }
    }
  };

  return (
    <SettingsContext.Provider value={{ settings, updateSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error("useSettings debe usarse dentro de un SettingsProvider");
  }
  return context;
};