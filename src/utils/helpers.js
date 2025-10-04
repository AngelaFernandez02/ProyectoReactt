// Funciones auxiliares para reutilizar en varios componentes

// Calcula el precio total multiplicando precio unitario * cantidad
export function calcularPrecioTotal(precio, cantidad) {
  return precio * cantidad;
}

// Aplica un descuento en porcentaje al total
export function aplicarDescuento(total, descuento) {
  return total - total * (descuento / 100);
}

// Filtra productos por nombre en base a una búsqueda
export function filtrarProductos(productos, busqueda) {
  return productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );
}

// Muestra un mensaje emergente (alerta) en pantalla
export function mostrarMensaje(mensaje) {
  alert(mensaje);
}
