import { useEffect, useState } from "react";
import Ordeneservice from "./Ordeneservi";
import Productoservice from "../productos/Productoservi";
import "./Fromordenes.css";

export default function FormOrdenes() {
  const [usuario, setUsuario] = useState(null);
  const [productos, setProductos] = useState([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [detalles, setDetalles] = useState([]);

  // Obtener usuario desde localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUsuario(JSON.parse(storedUser));
    }
  }, []);

  // Cargar productos
  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const res = await Productoservice.listar();
        setProductos(res);
      } catch (error) {
        console.error("Error cargando productos:", error);
      }
    };
    cargarProductos();
  }, []);

  const agregarDetalle = () => {
    const prod = productos.find((p) => p._id === productoSeleccionado);
    if (!prod) {
      alert("Selecciona un producto válido");
      return;
    }
    const subtotal = prod.precio * cantidad;
    setDetalles([
      ...detalles,
      { productoId: prod._id, nombre: prod.nombre, cantidad, subtotal },
    ]);
    setProductoSeleccionado("");
    setCantidad(1);
  };

  const eliminarDetalle = (index) => {
    setDetalles(detalles.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!usuario || !usuario._id) {
      alert("No se encontró el usuario logueado");
      console.error("Usuario inválido:", usuario);
      return;
    }

    if (detalles.length === 0) {
      alert("Agrega al menos un producto");
      return;
    }

    const total = detalles.reduce((acc, d) => acc + d.subtotal, 0);
    const nuevaOrden = {
      usuarioId: usuario._id,
      detalles,
      total,
    };

    try {
      await Ordeneservice.crear(nuevaOrden);
      alert("Orden creada con éxito");
      setDetalles([]);
    } catch (error) {
      console.error("Error creando orden:", error);
      alert("Error creando orden");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Crear Orden</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Producto */}
        <div>
          <label className="block mb-1 font-semibold">Producto</label>
          <select
            className="w-full border px-2 py-1"
            value={productoSeleccionado}
            onChange={(e) => setProductoSeleccionado(e.target.value)}
          >
            <option value="">Seleccione un producto</option>
            {productos.map((p) => (
              <option key={p._id} value={p._id}>
                {p.nombre} - ${p.precio}
              </option>
            ))}
          </select>
        </div>

        {/* Cantidad */}
        <div>
          <label className="block mb-1 font-semibold">Cantidad</label>
          <input
            type="number"
            min="1"
            className="w-full border px-2 py-1"
            value={cantidad}
            onChange={(e) => setCantidad(parseInt(e.target.value) || 1)}
          />
        </div>

        <button
          type="button"
          onClick={agregarDetalle}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Agregar a la orden
        </button>

        {/* Lista de productos agregados */}
        {detalles.length > 0 && (
          <div className="mt-4">
            <h3 className="font-bold mb-2">Detalles</h3>
            <div className="table-container">
            <table className="w-full border">
              <thead>
                <tr className="bg-gray-200">
                  <th data-label="Producto" className="border px-2">Producto</th>
                  <th data-label="Cantidad" className="border px-2">Cantidad</th>
                  <th data-label="Precio" className="border px-2">Subtotal</th>
                  <th className="border px-2">Acción</th>
                </tr>
              </thead>
              <tbody>
                {detalles.map((d, i) => (
                  <tr key={i}>
                    <td data-label="Producto" className="border px-2">{d.nombre}</td>
                    <td data-label="Cantidad" className="border px-2">{d.cantidad}</td>
                    <td data-label="Precio" className="border px-2">${d.subtotal}</td>
                    <td className="border px-2">
                      <button
                        type="button"
                        onClick={() => eliminarDetalle(i)}
                        className="text-red-500"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table></div>
            <div className="text-right mt-2 font-bold">
              Total: ${detalles.reduce((acc, d) => acc + d.subtotal, 0)}
            </div>
          </div>
        )}

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded mt-4"
        >
          Crear Orden
        </button>
      </form>
    </div>
  );
}
