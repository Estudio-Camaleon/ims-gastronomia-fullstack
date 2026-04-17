import { AlertTriangle, Package, Plus } from "lucide-react";

interface StockItem {
  id: number;
  nombre: string;
  cantidad: number;
  unidad: string;
  minimo: number;
  categoria: string;
}

const stockItems: StockItem[] = [
  {
    id: 1,
    nombre: "Harina 000",
    cantidad: 45,
    unidad: "kg",
    minimo: 50,
    categoria: "Ingredientes básicos",
  },
  {
    id: 2,
    nombre: "Muzzarella",
    cantidad: 28,
    unidad: "kg",
    minimo: 30,
    categoria: "Quesos",
  },
  {
    id: 3,
    nombre: "Tomate triturado",
    cantidad: 15,
    unidad: "latas",
    minimo: 20,
    categoria: "Ingredientes básicos",
  },
  {
    id: 4,
    nombre: "Aceitunas",
    cantidad: 8,
    unidad: "kg",
    minimo: 10,
    categoria: "Adicionales",
  },
  {
    id: 5,
    nombre: "Jamón",
    cantidad: 12,
    unidad: "kg",
    minimo: 15,
    categoria: "Fiambres",
  },
  {
    id: 6,
    nombre: "Morrones",
    cantidad: 6,
    unidad: "kg",
    minimo: 8,
    categoria: "Adicionales",
  },
  {
    id: 7,
    nombre: "Salame",
    cantidad: 18,
    unidad: "kg",
    minimo: 12,
    categoria: "Fiambres",
  },
  {
    id: 8,
    nombre: "Cebolla",
    cantidad: 25,
    unidad: "kg",
    minimo: 20,
    categoria: "Vegetales",
  },
  {
    id: 9,
    nombre: "Levadura",
    cantidad: 2,
    unidad: "kg",
    minimo: 5,
    categoria: "Ingredientes básicos",
  },
];

export function Stock() {
  const lowStock = stockItems.filter((item) => item.cantidad <= item.minimo);
  const categories = Array.from(
    new Set(stockItems.map((item) => item.categoria)),
  );

  return (
    <div className="flex-1 overflow-auto">
      {/* Ajuste de paddings para móvil (p-4) y PC (md:p-8) */}
      <div className="p-4 md:p-8">
        {/* Encabezado: Apilado en móvil (flex-col), alineado horizontal en PC (sm:flex-row) */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
          <div>
            <h2
              className="text-2xl md:text-3xl"
              style={{ fontFamily: "var(--font-brand)" }}
            >
              Stock
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Inventario de ingredientes
            </p>
          </div>
          <button className="w-full sm:w-auto px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 touch-manipulation">
            <Plus className="w-5 h-5" />
            Registrar Compra
          </button>
        </div>

        {/* Stats: De 1 columna en móvil a 3 en PC */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <Package className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <div className="text-3xl mb-1 font-bold">
                  {stockItems.length}
                </div>
                <div className="text-sm text-muted-foreground">
                  Total ingredientes
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6 text-red-700" />
              </div>
              <div>
                <div className="text-3xl mb-1 font-bold">{lowStock.length}</div>
                <div className="text-sm text-muted-foreground">Stock bajo</div>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                <Package className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div>
                <div className="text-3xl mb-1 font-bold">
                  {categories.length}
                </div>
                <div className="text-sm text-muted-foreground">Categorías</div>
              </div>
            </div>
          </div>
        </div>

        {/* Low Stock Alert */}
        {lowStock.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 md:p-6 mb-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-red-700 mt-1 shrink-0" />
              <div className="flex-1">
                <h3 className="text-red-900 mb-2 font-medium">
                  Alerta de stock bajo
                </h3>
                <p className="text-sm text-red-700 mb-4">
                  Los siguientes ingredientes están por debajo del nivel mínimo:
                </p>
                {/* Los items en alerta pasan de 1 columna a 2 o 3 dependiendo del tamaño de pantalla */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {lowStock.map((item) => (
                    <div
                      key={item.id}
                      className="text-sm text-red-700 bg-red-100/50 p-2 rounded-md"
                    >
                      • <span className="font-medium">{item.nombre}</span> (
                      {item.cantidad} {item.unidad})
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stock by Category */}
        {categories.map((category) => {
          const categoryItems = stockItems.filter(
            (item) => item.categoria === category,
          );

          return (
            <div key={category} className="mb-8">
              <h3 className="mb-4 font-medium px-1">{category}</h3>

              <div className="bg-card rounded-xl border border-border">
                {/* Scroll horizontal nativo para la tabla */}
                <div className="overflow-x-auto">
                  {/* Ancho mínimo para que la tabla no colapse en móviles */}
                  <table className="w-full min-w-[600px]">
                    <thead>
                      <tr className="border-b border-border bg-muted/10">
                        <th className="text-left p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                          Ingrediente
                        </th>
                        <th className="text-center p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                          Cantidad actual
                        </th>
                        <th className="text-center p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                          Stock mínimo
                        </th>
                        <th className="text-center p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                          Estado
                        </th>
                        <th className="text-right p-4 text-sm font-medium text-muted-foreground whitespace-nowrap">
                          Acciones
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {categoryItems.map((item) => {
                        const isLow = item.cantidad <= item.minimo;

                        return (
                          <tr
                            key={item.id}
                            className="border-b border-border hover:bg-muted/20 transition-colors"
                          >
                            <td className="p-4 font-medium whitespace-nowrap">
                              {item.nombre}
                            </td>
                            <td className="p-4 text-center whitespace-nowrap">
                              <span
                                className={`px-3 py-1 rounded-full text-sm ${isLow ? "bg-red-50 text-red-700 font-bold" : "text-foreground"}`}
                              >
                                {item.cantidad} {item.unidad}
                              </span>
                            </td>
                            <td className="p-4 text-center text-sm text-muted-foreground whitespace-nowrap">
                              {item.minimo} {item.unidad}
                            </td>
                            <td className="p-4 text-center whitespace-nowrap">
                              {isLow ? (
                                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium flex items-center justify-center gap-1 w-fit mx-auto">
                                  <AlertTriangle className="w-3 h-3" />
                                  Bajo
                                </span>
                              ) : (
                                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium w-fit mx-auto block">
                                  OK
                                </span>
                              )}
                            </td>
                            <td className="p-4 text-right whitespace-nowrap">
                              <button className="px-4 py-2 text-sm bg-secondary/20 text-secondary-foreground rounded-lg hover:bg-secondary/40 transition-colors">
                                Ajustar
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
