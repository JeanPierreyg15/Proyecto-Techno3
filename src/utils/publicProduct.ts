import type Producto from "../models/Product";
import type { ProductoPublico } from "../models/Product";

export function toPublicProduct(producto: Producto): ProductoPublico {
  const { precio: _precio, stock: _stock, productos_relacionados, ...datos } = producto;

  return {
    ...datos,
    productos_relacionados: productos_relacionados?.map(toPublicProduct) ?? productos_relacionados,
  };
}
