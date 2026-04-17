import { Plus, Pizza, Coffee, ShoppingBag } from "lucide-react";

interface Product {
  id: number;
  nombre: string;
  categoria: string;
  precio: Record<string, number>;
  disponible: boolean;
}

const products: Product[] = [
  {
    id: 1,
    nombre: "Napolitana",
    categoria: "Pizzas",
    precio: { Mediana: 2200, Grande: 3200 },
    disponible: true,
  },
  {
    id: 2,
    nombre: "Muzzarella",
    categoria: "Pizzas",
    precio: { Mediana: 1800, Grande: 2600 },
    disponible: true,
  },
  {
    id: 3,
    nombre: "Calabresa",
    categoria: "Pizzas",
    precio: { Mediana: 2000, Grande: 2900 },
    disponible: true,
  },
  {
    id: 4,
    nombre: "Especial",
    categoria: "Pizzas",
    precio: { Mediana: 2600, Grande: 3800 },
    disponible: true,
  },
  {
    id: 5,
    nombre: "Fugazzeta",
    categoria: "Pizzas",
    precio: { Mediana: 2100, Grande: 3000 },
    disponible: false,
  },
  {
    id: 6,
    nombre: "Coca Cola 1.5L",
    categoria: "Bebidas",
    precio: { Única: 800 },
    disponible: true,
  },
  {
    id: 7,
    nombre: "Coca Cola 2.25L",
    categoria: "Bebidas",
    precio: { Única: 1200 },
    disponible: true,
  },
  {
    id: 8,
    nombre: "Cerveza Quilmes",
    categoria: "Bebidas",
    precio: { Única: 600 },
    disponible: true,
  },
  {
    id: 9,
    nombre: "Fainá",
    categoria: "Extras",
    precio: { Porción: 400 },
    disponible: true,
  },
];

const categoryIcons: Record<string, any> = {
  Pizzas: Pizza,
  Bebidas: Coffee,
  Extras: ShoppingBag,
};

const categoryColors: Record<string, string> = {
  Pizzas: "bg-orange-100 text-orange-700",
  Bebidas: "bg-blue-100 text-blue-700",
  Extras: "bg-green-100 text-green-700",
};

export function Productos() {
  const categories = Array.from(new Set(products.map((p) => p.categoria)));

  return (
    <div className="flex-1 overflow-auto">
      {/* Reducimos el padding en pantallas móviles de p-8 a p-4 */}
      <div className="p-4 md:p-8">
        {/* Encabezado: flex-col en móviles, flex-row en PC */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 md:mb-8 gap-4">
          <div>
            <h2
              className="text-2xl md:text-3xl"
              style={{ fontFamily: "var(--font-brand)" }}
            >
              Productos
            </h2>
            <p className="text-sm md:text-base text-muted-foreground mt-1">
              Menú y precios
            </p>
          </div>
          <button className="w-full sm:w-auto px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 touch-manipulation">
            <Plus className="w-5 h-5" />
            Nuevo Producto
          </button>
        </div>

        {/* Categories Stats - Pasa de 1 a 3 columnas dependiendo del tamaño */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          {categories.map((category) => {
            const Icon = categoryIcons[category];
            const count = products.filter(
              (p) => p.categoria === category,
            ).length;

            return (
              <div
                key={category}
                className="bg-card p-6 rounded-xl border border-border"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div>
                    <div className="text-3xl mb-1 font-bold">{count}</div>
                    <div className="text-sm text-muted-foreground">
                      {category}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Products by Category */}
        {categories.map((category) => {
          const categoryProducts = products.filter(
            (p) => p.categoria === category,
          );

          return (
            <div key={category} className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[category]}`}
                >
                  {category}
                </span>
                <span className="text-sm text-muted-foreground font-medium">
                  {categoryProducts.length} productos
                </span>
              </div>

              {/* Grilla de productos: 1 columna en móvil, 2 en tablets, 3 en PC */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categoryProducts.map((product) => (
                  // flex flex-col ayuda a que los botones queden siempre abajo si hay tarjetas de distintos altos
                  <div
                    key={product.id}
                    className="bg-card p-4 md:p-6 rounded-xl border border-border flex flex-col"
                  >
                    <div className="flex items-start justify-between mb-4 gap-2">
                      <div>
                        <h3 className="font-medium leading-tight">
                          {product.nombre}
                        </h3>
                        <p className="text-xs md:text-sm text-muted-foreground mt-1">
                          {product.categoria}
                        </p>
                      </div>
                      {product.disponible ? (
                        <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium whitespace-nowrap">
                          Disponible
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs font-medium whitespace-nowrap">
                          No disponible
                        </span>
                      )}
                    </div>

                    {/* flex-1 empuja los botones de acción hacia el fondo de la tarjeta */}
                    <div className="space-y-2 flex-1">
                      {Object.entries(product.precio).map(([size, price]) => (
                        <div
                          key={size}
                          className="flex items-center justify-between"
                        >
                          <span className="text-sm text-muted-foreground">
                            {size}
                          </span>
                          <span className="font-medium">${price}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-border flex gap-2">
                      <button className="flex-1 px-4 py-2 text-sm bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-colors">
                        Editar
                      </button>
                      <button className="px-4 py-2 text-sm bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors">
                        Eliminar
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
