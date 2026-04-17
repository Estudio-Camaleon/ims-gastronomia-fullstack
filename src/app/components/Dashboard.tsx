import { TrendingUp, ShoppingBag, DollarSign, Users } from "lucide-react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const weekData = [
  { day: "Lun", ventas: 4200, pedidos: 32 },
  { day: "Mar", ventas: 3800, pedidos: 28 },
  { day: "Mié", ventas: 5100, pedidos: 38 },
  { day: "Jue", ventas: 4600, pedidos: 35 },
  { day: "Vie", ventas: 6800, pedidos: 52 },
  { day: "Sáb", ventas: 8200, pedidos: 64 },
  { day: "Dom", ventas: 7400, pedidos: 58 },
];

const topProducts = [
  { name: "Napolitana", cantidad: 45 },
  { name: "Muzzarella", cantidad: 38 },
  { name: "Calabresa", cantidad: 32 },
  { name: "Especial", cantidad: 28 },
];

export function Dashboard() {
  return (
    <div className="flex-1 overflow-auto bg-background">
      <div className="p-6 md:p-10 space-y-10">

        {/* HEADER */}
        <div>
          <h2
            className="text-3xl md:text-4xl font-semibold tracking-tight"
            style={{ fontFamily: "var(--font-brand)" }}
          >
            Resumen del día
          </h2>
          <p className="text-muted-foreground mt-2">
            Métricas principales y actividad en tiempo real
          </p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Ingresos",
              value: "$8.200",
              icon: DollarSign,
              extra: "+12% vs ayer",
            },
            {
              title: "Pedidos",
              value: "64",
              icon: ShoppingBag,
              extra: "+8% vs ayer",
            },
            {
              title: "Ticket promedio",
              value: "$128",
              icon: TrendingUp,
              extra: "+3% vs ayer",
            },
            {
              title: "Personal activo",
              value: "8",
              icon: Users,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
              </div>

              <div className="text-3xl md:text-4xl font-semibold tracking-tight">
                {item.value}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {item.title}
              </div>

              {item.extra && (
                <div className="mt-2 text-xs text-green-600">
                  {item.extra}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CHARTS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* LINE CHART */}
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <h3 className="mb-4 font-semibold">Ventas semanales</h3>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={weekData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(0,0,0,0.08)"
                />
                <XAxis dataKey="day" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="ventas"
                  stroke="var(--primary)"
                  strokeWidth={3}
                  dot={{ fill: "var(--primary)", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* BAR CHART */}
          <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
            <h3 className="mb-4 font-semibold">Top productos</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={topProducts}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(0,0,0,0.08)"
                />
                <XAxis dataKey="name" stroke="#888" fontSize={12} />
                <YAxis stroke="#888" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                  }}
                />
                <Bar
                  dataKey="cantidad"
                  fill="var(--primary)"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PEDIDOS ACTIVOS */}
        <div className="bg-card p-6 rounded-2xl border border-border shadow-sm">
          <h3 className="mb-6 font-semibold">Pedidos activos</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { label: "Pendientes", value: 5 },
              { label: "En preparación", value: 8 },
              { label: "Listos", value: 3 },
            ].map((item, i) => (
              <div
                key={i}
                className="p-5 rounded-xl border border-border bg-background flex flex-col items-start gap-1"
              >
                <div className="text-2xl font-semibold text-primary">
                  {item.value}
                </div>
                <div className="text-sm text-muted-foreground">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}