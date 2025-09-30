import { useEffect, useState } from "react";
import Ordeneservice from "../ordenes/Ordeneservi";
import "./ordenes.css";
import productoService from "../productos/productoservi"; 

import { useNavigate } from "react-router-dom";
export default function Ordenes() {
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [productos, setProductos] = useState([]);

const navigate = useNavigate();
const fromOrdenes= ()=>{
  navigate("/dashboard/fromOrdenes")
}
useEffect(() => {
  const fetchProductos = async () => {
    try {
      const listproductos = await productoService.listar();
      if (listproductos.productos) {
        setProductos(listproductos.productos);
      } else {
        setProductos(listproductos);
      }
    } catch (error) {
      console.error("Error cargando productos:", error);
    }
  };
  fetchProductos();
}, []);

  // mover fetchOrdenes afuera del useEffect
  const fetchOrdenes = async () => {
    try {
      const data = await Ordeneservice.listar();
      setOrdenes(data);
    } catch (err) {
      console.error("Error cargando órdenes:", err);
      setError("No se pudieron cargar las órdenes");
    } finally {
      setLoading(false);
    }
  };

  // Obtener todas las órdenes al montar
  useEffect(() => {
    fetchOrdenes();
  }, []);

  // Cancelar orden
  const handleCancelar = async (id) => {
    if (!window.confirm("¿Seguro que deseas cancelar esta orden?")) return;

    try {
      await Ordeneservice.actualizar(id, { estado: "cancelado" });
      fetchOrdenes(); // ahora sí la reconoce
    } catch (error) {
      console.error("Error cancelando orden:", error);
    }
  };

  if (loading) return <p>Cargando órdenes...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div className="p-4">
  <div className="mb-4">
    <h1>Ordenes</h1>
    <button className="btn-crear" onClick={fromOrdenes}>Crear +</button>
  </div>
  
  <div>
    <tbody>
      {ordenes.length > 0 ? (
        ordenes.map((orden) => (
          <tr key={orden._id}>
            <td>{orden._id}</td>
              <td>{orden.usuarioId.nombre || "Usuario desconocido"}</td>
            <td>{new Date(orden.createdAt).toLocaleDateString("es-CO")}</td>
            <td>
              <ul className="ul-orden">
  {orden.detalles.map((detalle, index) => {
    const prod = productos.find(p => p._id === detalle.productoId);
    return (
      <li key={detalle.productoId || index}>
        Producto: {prod ? prod.nombre : "Producto desconocido"} <br />
        Cantidad: {detalle.cantidad} <br />
        Precio: ${detalle.precioUnitario || "N/A"} <br />
        Subtotal: ${detalle.subtotal}
      </li>
    );
  })}
</ul>
            </td>
            <td>Total ${orden.total}</td>
            <td>{orden.estado}</td>
            <td>
              {orden.estado !== "cancelado" ? (
                <button
                  onClick={() => handleCancelar(orden._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Cancelar
                </button>
              ) : (
                <span className="text-gray-500">Cancelada</span>
              )}
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="7">No hay órdenes registradas</td>
        </tr>
      )}
    </tbody>
  </div>
</div>
  );
}
