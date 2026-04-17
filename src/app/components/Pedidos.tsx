import { useState } from "react";
import {
  Plus,
  Clock,
  ChefHat,
  CheckCircle,
  Truck,
  MapPin,
  Store,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";

type OrderStatus = "Pendiente" | "En preparación" | "Listo" | "Entregado";
type OrderType = "Local" | "Retiro" | "Delivery";

interface Order {
  id: number;
  cliente: string;
  telefono: string;
  items: string[];
  total: number;
  tipo: OrderType;
  estado: OrderStatus;
  repartidor?: string;
  hora: string;
}

const mockOrders: Order[] = [
  {
    id: 1,
    cliente: "Juan Pérez",
    telefono: "11-2345-6789",
    items: ["Napolitana grande", "Coca Cola 1.5L"],
    total: 3200,
    tipo: "Delivery",
    estado: "Pendiente",
    hora: "19:45",
  },
  {
    id: 2,
    cliente: "María García",
    telefono: "11-3456-7890",
    items: ["Muzzarella mediana", "Faina"],
    total: 2100,
    tipo: "Retiro",
    estado: "En preparación",
    hora: "19:30",
  },
  {
    id: 3,
    cliente: "Carlos López",
    telefono: "11-4567-8901",
    items: ["Especial grande", "Napolitana grande"],
    total: 5800,
    tipo: "Delivery",
    estado: "En preparación",
    repartidor: "Roberto",
    hora: "19:20",
  },
  {
    id: 4,
    cliente: "Mesa 5",
    telefono: "-",
    items: ["Calabresa mediana", "Cerveza x2"],
    total: 2900,
    tipo: "Local",
    estado: "Listo",
    hora: "19:15",
  },
  {
    id: 5,
    cliente: "Ana Martínez",
    telefono: "11-5678-9012",
    items: ["Muzzarella grande"],
    total: 2600,
    tipo: "Retiro",
    estado: "Listo",
    hora: "19:10",
  },
];

export function Pedidos() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [showNewOrder, setShowNewOrder] = useState(false);

  const statusConfig: Record<
    OrderStatus,
    { color: string; icon: any; bg: string }
  > = {
    Pendiente: {
      color: "text-orange-600",
      icon: Clock,
      bg: "bg-orange-50 border-orange-200",
    },
    "En preparación": {
      color: "text-blue-600",
      icon: ChefHat,
      bg: "bg-blue-50 border-blue-200",
    },
    Listo: {
      color: "text-green-600",
      icon: CheckCircle,
      bg: "bg-green-50 border-green-200",
    },
    Entregado: {
      color: "text-gray-500",
      icon: CheckCircle,
      bg: "bg-gray-50 border-gray-200",
    },
  };

  const typeIcon: Record<OrderType, any> = {
    Local: Store,
    Retiro: MapPin,
    Delivery: Truck,
  };

  const updateOrderStatus = (orderId: number, newStatus: OrderStatus) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, estado: newStatus } : order,
      ),
    );
  };

  const getOrdersByStatus = (status: OrderStatus) => {
    return orders.filter((order) => order.estado === status);
  };

  // --- FUNCIONES PARA DRAG & DROP ---

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    orderId: number,
  ) => {
    e.dataTransfer.setData("orderId", orderId.toString());
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    newStatus: OrderStatus,
  ) => {
    e.preventDefault();
    const orderIdStr = e.dataTransfer.getData("orderId");
    if (orderIdStr) {
      const orderId = parseInt(orderIdStr, 10);
      updateOrderStatus(orderId, newStatus);
    }
  };

  return (
    <div className="flex-1 overflow-auto">
      {/* Reducimos el padding en móviles */}
      <div className="p-4 md:p-8">
        
        {/* Cambiamos flex para que el botón "Nuevo Pedido" baje en móviles si es necesario */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl" style={{ fontFamily: "var(--font-brand)" }}>Pedidos</h2>
            <p className="text-sm md:text-base text-muted-foreground mt-1">Gestión en tiempo real</p>
          </div>
          <button
            onClick={() => setShowNewOrder(!showNewOrder)}
            className="w-full sm:w-auto px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 touch-manipulation"
          >
            <Plus className="w-5 h-5" />
            Nuevo Pedido
          </button>
        </div>

        {/* New Order Form */}
        {showNewOrder && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card p-4 md:p-6 rounded-xl border border-border mb-8"
          >
            <h3 className="mb-4">Crear nuevo pedido</h3>
            {/* Los inputs se apilan en móvil y usan 3 columnas en pantallas medianas+ */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder="Nombre del cliente"
                className="px-4 py-3 bg-input-background border border-input rounded-lg"
              />
              <input
                type="tel"
                placeholder="Teléfono"
                className="px-4 py-3 bg-input-background border border-input rounded-lg"
              />
              <select className="px-4 py-3 bg-input-background border border-input rounded-lg">
                <option>Tipo de pedido</option>
                <option>Local</option>
                <option>Retiro</option>
                <option>Delivery</option>
              </select>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 md:flex-none px-6 py-2 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90">
                Guardar
              </button>
              <button
                onClick={() => setShowNewOrder(false)}
                className="flex-1 md:flex-none px-6 py-2 bg-muted text-muted-foreground rounded-lg hover:opacity-90"
              >
                Cancelar
              </button>
            </div>
          </motion.div>
        )}

        {/* Kanban View */}
        {/* Aquí la magia: scroll horizontal en móvil (flex overflow-x-auto) y grilla en PC (lg:grid) */}
        <div className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 md:gap-6 pb-4 snap-x snap-mandatory hide-scrollbar">
          {(
            [
              "Pendiente",
              "En preparación",
              "Listo",
              "Entregado",
            ] as OrderStatus[]
          ).map((status) => {
            const statusOrders = getOrdersByStatus(status);
            const config = statusConfig[status];
            const StatusIcon = config.icon;

            return (
              <div
                key={status}
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, status)}
                // Ancho mínimo de la columna en móvil: min-w-[85vw] (85% de la pantalla)
                className="flex flex-col h-full bg-transparent rounded-xl transition-colors min-w-[85vw] sm:min-w-[320px] lg:min-w-0 snap-center"
              >
                <div className="flex items-center gap-2 mb-4">
                  <StatusIcon className={`w-5 h-5 ${config.color}`} />
                  <h3 className="text-sm font-semibold">{status}</h3>
                  <span className="ml-auto text-xs bg-muted px-2 py-1 rounded-full">
                    {statusOrders.length}
                  </span>
                </div>

                <div className="space-y-3 flex-1 min-h-[150px] p-2 -mx-2 rounded-lg">
                  {statusOrders.map((order) => {
                    const TypeIcon = typeIcon[order.tipo];

                    return (
                      <motion.div
                        key={order.id}
                        layout
                        draggable
                        onDragStart={
                          ((e: React.DragEvent<HTMLDivElement>) =>
                            handleDragStart(e, order.id)) as any
                        }
                        className={`p-4 rounded-xl border ${config.bg} cursor-grab active:cursor-grabbing hover:shadow-md transition-all duration-200`}
                      >
                        <div className="flex items-start justify-between mb-3 pointer-events-none">
                          <div>
                            <div className="font-medium mb-1">
                              {order.cliente}
                            </div>
                            {order.telefono !== "-" && (
                              <div className="text-xs text-muted-foreground flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                {order.telefono}
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <TypeIcon className="w-4 h-4" />
                          </div>
                        </div>

                        <div className="text-xs text-muted-foreground mb-3 space-y-1 pointer-events-none">
                          {order.items.map((item, i) => (
                            <div key={i}>• {item}</div>
                          ))}
                        </div>

                        {order.repartidor && (
                          <div className="text-xs bg-white/50 px-2 py-1 rounded mb-3 pointer-events-none">
                            Repartidor: {order.repartidor}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-3 border-t border-border/50 pointer-events-none">
                          <span className="font-medium">${order.total}</span>
                          <span className="text-xs text-muted-foreground">
                            {order.hora}
                          </span>
                        </div>

                        {status !== "Entregado" && (
                          <div className="mt-3 pt-3 border-t border-border/50">
                            <select
                              value={order.estado}
                              onChange={(e) =>
                                updateOrderStatus(
                                  order.id,
                                  e.target.value as OrderStatus,
                                )
                              }
                              className="w-full px-3 py-2 text-xs bg-white border border-border rounded-lg cursor-pointer"
                              onMouseDown={(e) => e.stopPropagation()}
                            >
                              <option value="Pendiente">Pendiente</option>
                              <option value="En preparación">
                                En preparación
                              </option>
                              <option value="Listo">Listo</option>
                              <option value="Entregado">Entregado</option>
                            </select>
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}