import React from "react";
import Navbar from "./componentes/Navbar";
import Banner from "./componentes/Banner";
import ListaProductos from "./componentes/ListaProductos";
import Carrito from "./componentes/Carrito";
import Footer from "./componentes/Footer";
import { mostrarMensaje } from "./utils/helpers";
// index.js o App.js
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // si usas componentes JS de bootstrap como dropdowns


function App() {
  const [carrito, setCarrito] = React.useState([]);

  const productos = [
    {
      id: 1,
      nombre: "Gloss Bomb Universal Lip Luminizer",
      precio: 22,
      cantidad: 2,
      imagen: "https://hips.hearstapps.com/vader-prod.s3.amazonaws.com/1724233436-gloss-fenty-beauty-66c5b69c52ef0.jpg",
    },
    {
      id: 2,
      nombre: "Pro Filt’r Soft Matte Foundation",
      precio: 38,
      cantidad: 1,
      imagen: "https://m.media-amazon.com/images/I/415P9xHLUpL._UF1000,1000_QL80_.jpg",
    },
    {
      id: 3,
      nombre: "Killawatt Freestyle Highlighter",
      precio: 36,
      cantidad: 3,
      imagen: "https://beautyloversmexico.com/cdn/shop/products/33A75330-E5C9-4DFF-84D4-BD956CB4295A_533x.webp?v=1674786643",
    },
  ];

  function agregarAlCarrito(producto) {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      if (existe) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + producto.cantidad } : p
        );
      } else {
        return [...prev, producto];
      }
    });
    mostrarMensaje(`Has agregado ${producto.cantidad} ${producto.nombre} al carrito.`);
  }

  function actualizarCantidad(id, cantidadNueva) {
    setCarrito((prev) =>
      prev.map((p) => (p.id === id ? { ...p, cantidad: cantidadNueva } : p))
    );
  }

  function eliminarProducto(id) {
    setCarrito((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div>
      <Navbar />
      <Banner />
      <ListaProductos productos={productos} agregarAlCarrito={agregarAlCarrito} />
      <Carrito carrito={carrito} actualizarCantidad={actualizarCantidad} eliminarProducto={eliminarProducto} />
      <Footer />
    </div>
  );
}

export default App;
