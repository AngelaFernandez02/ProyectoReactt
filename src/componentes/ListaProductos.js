import React, { useState } from "react";
import { calcularPrecioTotal, aplicarDescuento, filtrarProductos } from "../utils/helpers";

function ListaProductos({ productos, agregarAlCarrito }) {
  // Estado para manejar la búsqueda de productos
  const [busqueda, setBusqueda] = useState("");

  // Filtra productos en base al texto ingresado en el input
  const productosFiltrados = filtrarProductos(productos, busqueda);

  return (
    <div className="container my-5" id="productos">
      <h2 className="mb-4 text-center fw-bold">Nuestros Productos</h2>

      {/* Barra de búsqueda */}
      <div className="d-flex justify-content-center mb-4">
        <input
          type="text"
          placeholder="Buscar maquillaje..."
          className="form-control w-50 shadow-sm"
          style={{ borderRadius: "30px", padding: "10px 20px" }}
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* Listado de productos */}
      <div className="row">
        {productosFiltrados.map((p) => {
          const total = calcularPrecioTotal(p.precio, p.cantidad);
          const precioFinal = aplicarDescuento(total, 15);

          return (
            <div key={p.id} className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                <img src={p.imagen} className="card-img-top" alt={p.nombre} />
                <div className="card-body">
                  <h5 className="card-title">{p.nombre}</h5>
                  <p className="card-text">
                    Precio unitario: ${p.precio} <br />
                    Cantidad: {p.cantidad} <br />
                    Total: ${total} <br />
                    Con descuento: ${precioFinal}
                  </p>
                  <button
                    className="btn btn-dark"
                    onClick={() => agregarAlCarrito(p)}
                  >
                    Agregar al carrito
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ListaProductos;
