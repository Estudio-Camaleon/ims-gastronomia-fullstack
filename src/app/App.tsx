import { useState } from "react";
import { Menu, X } from "lucide-react";

// Contextos
import { AuthProvider, useAuth } from "./context/AuthContext";
import { SettingsProvider } from "./context/SettingsContext";

// Componentes
import { Sidebar } from "./components/Sidebar";
import { Login } from "./components/Login";
import { Dashboard } from "./components/Dashboard";
import { Pedidos } from "./components/Pedidos";
import { Ventas } from "./components/Ventas";
import { Personal } from "./components/Personal";
import { Productos } from "./components/Productos";
import { Stock } from "./components/Stock";
import { Configuracion } from "./components/Configuracion";

/**
 * Componente que contiene la lógica principal de la aplicación
 * una vez que el usuario ha iniciado sesión.
 */
function MainContent() {
  const { user } = useAuth(); // Verifica si hay una sesión activa 
  const [activeModule, setActiveModule] = useState("dashboard");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Si no hay usuario logueado, mostramos la pantalla de Login 
  if (!user) {
    return <Login />;
  }

  // Función para renderizar el módulo seleccionado en el Sidebar 
  const renderModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <Dashboard />;
      case "pedidos":
        return <Pedidos />;
      case "ventas":
        return <Ventas />;
      case "personal":
        return <Personal />;
      case "productos":
        return <Productos />;
      case "stock":
        return <Stock />;
      case "configuracion":
        return <Configuracion />;
      default:
        return <Dashboard />;
    }
  };

  // Cierra el menú móvil automáticamente al cambiar de sección [cite: 40, 138]
  const handleModuleChange = (module: string) => {
    setActiveModule(module);
    setIsMobileMenuOpen(false);
  };

  return (
    <div
      className="flex h-screen w-full flex-col md:flex-row overflow-hidden"
      style={{ fontFamily: "var(--font-body)" }}
    >
      {/* --- BARRA SUPERIOR (SOLO MÓVIL) --- [cite: 41, 133, 134] */}
      <div className="md:hidden flex items-center justify-between p-4 bg-background border-b border-border z-20 shadow-sm">
        <span className="font-bold text-primary">Gestión IMS</span>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 bg-muted rounded-lg text-foreground hover:bg-muted/80 transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* --- SIDEBAR (RESPONSIVE / OFF-CANVAS) --- [cite: 44, 45, 135] */}
      <div
        className={`
          fixed inset-y-0 left-0 z-30 transform bg-background transition-transform duration-300 ease-in-out w-64 md:relative md:translate-x-0 border-r border-border
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <Sidebar
          activeModule={activeModule}
          onModuleChange={handleModuleChange}
        />
      </div>

      {/* --- OVERLAY PARA MÓVIL --- [cite: 46, 136, 137] */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* --- ÁREA DE CONTENIDO PRINCIPAL --- [cite: 46] */}
      <main className="flex-1 overflow-auto relative z-0">
        {renderModule()}
      </main>
    </div>
  );
}

/**
 * Punto de entrada de la aplicación que envuelve todo en los Proveedores de Contexto
 */
export default function App() {
  return (
    <AuthProvider>
      <SettingsProvider>
        <MainContent />
      </SettingsProvider>
    </AuthProvider>
  );
}