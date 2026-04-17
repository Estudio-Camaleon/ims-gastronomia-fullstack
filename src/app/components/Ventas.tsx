import { DollarSign, CreditCard, Banknote, TrendingUp } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const monthlyData = [
  { mes: "Ene", ventas: 125000 },
  { mes: "Feb", ventas: 118000 },
  { mes: "Mar", ventas: 142000 },
  { mes: "Abr", ventas: 138000 },
];

const paymentMethods = [
  { name: "Efectivo", value: 52, color: "#edbf45" },
  { name: "Transferencia", value: 32, color: "#f3d76c" },
  { name: "Tarjeta", value: 16, color: "#c9a236" },
];

const recentSales = [
  {
    id: 1,
    fecha: "12/04/2026 20:15",
    cliente: "Juan Pérez",
    metodo: "Efectivo",
    total: 3200,
  },
  {
    id: 2,
    fecha: "12/04/2026 19:45",
    cliente: "María García",
    metodo: "Transferencia",
    total: 2100,
  },
  {
    id: 3,
    fecha: "12/04/2026 19:30",
    cliente: "Carlos López",
    metodo: "Tarjeta",
    total: 5800,
  },
  {
    id: 4,
    fecha: "12/04/2026 19:15",
    cliente: "Mesa 5",
    metodo: "Efectivo",
    total: 2900,
  },
  {
    id: 5,
    fecha: "12/04/2026 19:00",
    cliente: "Ana Martínez",
    metodo: "Transferencia",
    total: 2600,
  },
];

export function Ventas() {
  return (
    <div className="flex-1 overflow-auto">
      {/* Ajuste de paddings para móvil y PC */}
      <div className="p-4 md:p-8">
        <div className="mb-6 md:mb-8">
          <h2
            className="text-2xl md:text-3xl"
            style={{ fontFamily: "var(--font-brand)" }}
          >
            Ventas
          </h2>
          <p className="text-sm md:text-base text-muted-foreground mt-1">
            Ingresos y reportes
          </p>
        </div>

        {/* KPIs: Pasa de 1 a 2 y luego a 4 columnas según la pantalla */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <DollarSign className="w-6 h-6 text-secondary-foreground" />
              </div>
            </div>
            <div className="text-3xl mb-1 font-bold">$8.200</div>
            <div className="text-sm text-muted-foreground">Ventas del día</div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <TrendingUp className="w-6 h-6 text-secondary-foreground" />
              </div>
            </div>
            <div className="text-3xl mb-1 font-bold">$138.000</div>
            <div className="text-sm text-muted-foreground">Ventas del mes</div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <Banknote className="w-6 h-6 text-secondary-foreground" />
              </div>
            </div>
            <div className="text-3xl mb-1 font-bold">$128</div>
            <div className="text-sm text-muted-foreground">Ticket promedio</div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <CreditCard className="w-6 h-6 text-secondary-foreground" />
              </div>
            </div>
            <div className="text-3xl mb-1 font-bold">64</div>
            <div className="text-sm text-muted-foreground">
              Transacciones hoy
            </div>
          </div>
        </div>

        {/* Charts: 1 columna en celular/tablet, 2 en pantallas grandes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-card p-4 md:p-6 rounded-xl border border-border">
            <h3 className="mb-4 font-medium">Ventas mensuales</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(42, 36, 22, 0.1)"
                />
                {/* Agregamos tickMargin para que los textos respiren en el celular */}
                <XAxis
                  dataKey="mes"
                  stroke="#6b6554"
                  fontSize={12}
                  tickMargin={10}
                />
                <YAxis stroke="#6b6554" fontSize={12} tickMargin={10} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f5f2e6",
                    border: "1px solid rgba(42, 36, 22, 0.15)",
                    borderRadius: "8px",
                  }}
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Bar dataKey="ventas" fill="#edbf45" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card p-4 md:p-6 rounded-xl border border-border">
            <h3 className="mb-4 font-medium">Métodos de pago</h3>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={paymentMethods}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  // Simplificamos la etiqueta en pantallas muy estrechas delegándolo a Recharts
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {paymentMethods.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#f5f2e6",
                    border: "1px solid rgba(42, 36, 22, 0.15)",
                    borderRadius: "8px",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Sales Table */}
        <div className="bg-card rounded-xl border border-border">
          <div className="p-4 md:p-6 border-b border-border">
            <h3 className="font-medium">Ventas recientes</h3>
          </div>
          <div className="overflow-x-auto">
            {/* Establecemos ancho mínimo para evitar que se apriete la tabla */}
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-border bg-muted/10">
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Fecha y hora
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Cliente
                  </th>
                  <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Método de pago
                  </th>
                  <th className="text-right p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentSales.map((sale) => (
                  <tr
                    key={sale.id}
                    className="border-b border-border hover:bg-muted/20 transition-colors"
                  >
                    <td className="p-4 text-sm whitespace-nowrap text-muted-foreground">
                      {sale.fecha}
                    </td>
                    <td className="p-4 font-medium whitespace-nowrap">
                      {sale.cliente}
                    </td>
                    <td className="p-4 whitespace-nowrap">
                      <span className="px-3 py-1 bg-secondary/20 text-xs font-medium rounded-full">
                        {sale.metodo}
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold whitespace-nowrap">
                      ${sale.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Cierre de caja */}
        <div className="mt-6 md:mt-8 flex justify-end">
          {/* w-full en móvil, w-auto en PC */}
          <button className="w-full sm:w-auto px-8 py-3 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium touch-manipulation">
            Cerrar Caja del Día
          </button>
        </div>
      </div>
    </div>
  );
}
