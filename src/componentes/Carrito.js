import { calcularPrecioTotal, aplicarDescuento } from "../utils/helpers";

function Carrito({ carrito, actualizarCantidad, eliminarProducto }) {
  const totalCarrito = carrito.reduce(
    (acc, p) => acc + aplicarDescuento(calcularPrecioTotal(p.precio, p.cantidad), 15),
    0
  );

  return (
    <div className="container mt-4">
      <h3>Carrito de Compras</h3>
      {carrito.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <ul className="list-group">
          {carrito.map((p) => (
            <li key={p.id} className="list-group-item d-flex justify-content-between align-items-center">
              <div>
                {p.nombre} x{" "}
                <input
                  type="number"
                  min="1"
                  value={p.cantidad}
                  style={{ width: "60px" }}
                  onChange={(e) => actualizarCantidad(p.id, Number(e.target.value))}
                />
              </div>
              <div>
                ${aplicarDescuento(calcularPrecioTotal(p.precio, p.cantidad), 15)}{" "}
                <button
                  className="btn btn-sm btn-danger ms-2"
                  onClick={() => eliminarProducto(p.id)}
                >
                  Eliminar producto
                </button>
              </div>
            </li>
          ))}
          <li className="list-group-item d-flex justify-content-between fw-bold">
            Total: <span>${totalCarrito}</span>
          </li>
        </ul>
      )}
    </div>
  );
}

export default Carrito;
