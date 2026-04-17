import {
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
  Users,
  Pizza,
  Package,
  Settings,
} from "lucide-react";

interface SidebarProps {
  activeModule: string;
  onModuleChange: (module: string) => void;
}

export function Sidebar({ activeModule, onModuleChange }: SidebarProps) {
  const modules = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "pedidos", label: "Pedidos", icon: ShoppingBag },
    { id: "ventas", label: "Ventas", icon: TrendingUp },
    { id: "personal", label: "Personal", icon: Users },
    { id: "productos", label: "Productos", icon: Pizza },
    { id: "stock", label: "Stock", icon: Package },
  ];

  return (
    <aside className="h-full w-64 bg-sidebar border-r border-sidebar-border flex flex-col overflow-y-auto">

      {/* HEADER */}
      <div className="p-6 border-b border-sidebar-border shrink-0">
        <img className="h-20" src="/logo.webp" alt="Logo" />
        <p className="text-sm text-sidebar-foreground/60 mt-1">
          Sistema de Gestión
        </p>
      </div>

      {/* NAV */}
      <nav className="flex-1 p-4">
        {modules.map((module) => {
          const Icon = module.icon;
          const isActive = activeModule === module.id;

          return (
            <button
              key={module.id}
              onClick={() => onModuleChange(module.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200 ${
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{module.label}</span>
            </button>
          );
        })}
      </nav>

      {/* FOOTER */}
      <div className="p-4 border-t border-sidebar-border space-y-3 shrink-0">

        {/* CONFIG BUTTON */}
        <button
          onClick={() => onModuleChange("configuracion")}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
            activeModule === "configuracion"
              ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
              : "text-sidebar-foreground hover:bg-sidebar-accent"
          }`}
        >
          <Settings className="w-5 h-5" />
          <span>Configuración</span>
        </button>

        {/* DATE */}
        <div className="text-xs text-sidebar-foreground/40 capitalize">
          {new Date().toLocaleDateString("es-ES", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </div>
      </div>
    </aside>
  );
}