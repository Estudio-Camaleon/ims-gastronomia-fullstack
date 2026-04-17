import { UserPlus, User, Clock } from "lucide-react";

interface Employee {
  id: number;
  nombre: string;
  rol: string;
  turno: string;
  activo: boolean;
  telefono: string;
  ingreso: string;
}

const employees: Employee[] = [
  {
    id: 1,
    nombre: "Roberto Gómez",
    rol: "Repartidor",
    turno: "18:00 - 00:00",
    activo: true,
    telefono: "11-2345-6789",
    ingreso: "2023-01-15",
  },
  {
    id: 2,
    nombre: "Sofia Martínez",
    rol: "Cajero",
    turno: "18:00 - 00:00",
    activo: true,
    telefono: "11-3456-7890",
    ingreso: "2023-03-20",
  },
  {
    id: 3,
    nombre: "Diego Fernández",
    rol: "Cocinero",
    turno: "18:00 - 00:00",
    activo: true,
    telefono: "11-4567-8901",
    ingreso: "2022-11-10",
  },
  {
    id: 4,
    nombre: "Laura Pérez",
    rol: "Cocinero",
    turno: "18:00 - 00:00",
    activo: true,
    telefono: "11-5678-9012",
    ingreso: "2023-02-05",
  },
  {
    id: 5,
    nombre: "Martín Silva",
    rol: "Repartidor",
    turno: "18:00 - 00:00",
    activo: true,
    telefono: "11-6789-0123",
    ingreso: "2023-04-12",
  },
  {
    id: 6,
    nombre: "Carolina Torres",
    rol: "Administrador",
    turno: "10:00 - 18:00",
    activo: false,
    telefono: "11-7890-1234",
    ingreso: "2022-08-01",
  },
];

const roleColors: Record<string, string> = {
  Administrador: "bg-purple-100 text-purple-700",
  Cajero: "bg-blue-100 text-blue-700",
  Cocinero: "bg-green-100 text-green-700",
  Repartidor: "bg-orange-100 text-orange-700",
};

export function Personal() {
  const activeEmployees = employees.filter((e) => e.activo);

  return (
    <div className="flex-1 overflow-auto">
      {/* Ajuste de padding: p-4 en móvil, p-8 en PC */}
      <div className="p-4 md:p-8">
        {/* Encabezado flex adaptativo */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
          <div>
            <h2
              className="text-2xl md:text-3xl"
              style={{ fontFamily: "var(--font-brand)" }}
            >
              Personal
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Gestión de empleados y turnos
            </p>
          </div>
          <button className="w-full sm:w-auto px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 touch-manipulation">
            <UserPlus className="w-5 h-5" />
            Nuevo Empleado
          </button>
        </div>

        {/* Stats - Pasa de 1 columna a 3 en pantallas grandes */}
        {/* Tu código original decía grid-cols-4 pero solo tenías 3 tarjetas, así que sm:grid-cols-3 es perfecto */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <User className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <div className="text-3xl mb-1 font-bold">
                  {employees.length}
                </div>
                <div className="text-sm text-muted-foreground">
                  Total empleados
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-green-700" />
              </div>
              <div>
                <div className="text-3xl mb-1 font-bold">
                  {activeEmployees.length}
                </div>
                <div className="text-sm text-muted-foreground">
                  En turno actual
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <User className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <div className="text-3xl mb-1 font-bold">4</div>
                <div className="text-sm text-muted-foreground">
                  Roles activos
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Employee List */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-4 md:p-6 border-b border-border">
            <h3 className="font-medium">Lista de empleados</h3>
          </div>

          {/* Contenedor con scroll horizontal para la tabla en móviles */}
          <div className="overflow-x-auto">
            {/* Le damos un min-w a la tabla para que no se apriete el texto en celulares */}
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="border-b border-border bg-muted/10">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Nombre
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Rol
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Turno
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Teléfono
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Ingreso
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Estado
                  </th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee) => (
                  <tr
                    key={employee.id}
                    className="border-b border-border hover:bg-muted/20 transition-colors"
                  >
                    <td className="p-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center shrink-0">
                          <User className="w-5 h-5 text-secondary-foreground" />
                        </div>
                        <span className="font-medium">{employee.nombre}</span>
                      </div>
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${roleColors[employee.rol]}`}
                      >
                        {employee.rol}
                      </span>
                    </td>
                    <td className="p-4 text-sm whitespace-nowrap text-muted-foreground">
                      {employee.turno}
                    </td>
                    <td className="p-4 text-sm whitespace-nowrap text-muted-foreground">
                      {employee.telefono}
                    </td>
                    <td className="p-4 text-sm whitespace-nowrap text-muted-foreground">
                      {employee.ingreso}
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      {employee.activo ? (
                        <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                          En turno
                        </span>
                      ) : (
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                          Fuera de turno
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right whitespace-nowrap">
                      <button className="px-4 py-2 text-sm bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors">
                        Editar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
