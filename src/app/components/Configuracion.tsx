import { useState } from "react";

export function Configuracion() {
  const [primaryColor, setPrimaryColor] = useState("#ff721e");
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-6 md:p-10 space-y-10">

        {/* HEADER */}
        <div>
          <h2 className="text-3xl font-semibold tracking-tight">
            Configuración
          </h2>
          <p className="text-muted-foreground mt-2">
            Personalizá el sistema según tu negocio
          </p>
        </div>

        {/* GENERAL */}
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm space-y-6">
          <h3 className="font-semibold">General</h3>

          <div className="flex items-center justify-between">
            <span>Modo oscuro</span>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`px-4 py-2 rounded-lg text-sm transition ${
                darkMode
                  ? "bg-primary text-white"
                  : "bg-muted text-foreground"
              }`}
            >
              {darkMode ? "Activado" : "Desactivado"}
            </button>
          </div>
        </div>

        {/* COLORES */}
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm space-y-6">
          <h3 className="font-semibold">Colores</h3>

          <div className="flex items-center justify-between">
            <span>Color principal</span>
            <input
              type="color"
              value={primaryColor}
              onChange={(e) => setPrimaryColor(e.target.value)}
              className="w-12 h-10 rounded-lg border border-border cursor-pointer"
            />
          </div>

          <div className="text-sm text-muted-foreground">
            Este color se usa en botones y elementos principales
          </div>
        </div>

        {/* NEGOCIO */}
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm space-y-6">
          <h3 className="font-semibold">Datos del negocio</h3>

          <input
            type="text"
            placeholder="Nombre del negocio"
            className="w-full p-3 rounded-lg border border-border bg-background"
          />

          <input
            type="text"
            placeholder="Dirección"
            className="w-full p-3 rounded-lg border border-border bg-background"
          />

          <input
            type="text"
            placeholder="Teléfono"
            className="w-full p-3 rounded-lg border border-border bg-background"
          />
        </div>

      </div>
    </div>
  );
} 