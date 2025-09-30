import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import productoService from "../productos/productoservi"; 
import "./productos.css";

export default function Productos() {
  const navigate = useNavigate();

  const formproductos = () => navigate("/dashboard/fromproductos");

  const [productos, setProductos] = useState([]);

  const fetchproductos = async () => {
    try {
      const listproductos = await productoService.listar();
      console.log("Respuesta completa del backend:", listproductos);

      if (listproductos.productos) {
        setProductos(listproductos.productos);
      } else {
        setProductos(listproductos);
      }
    } catch (error) {
      console.error("Error cargando productos:", error);
    }
  };

  useEffect(() => {
    fetchproductos();
  }, []);

  const handdleRemove = async (id) => {
    if (!window.confirm("¿Seguro que deseas eliminar este producto?")) return;

    try {
      await productoService.eliminar(id);
      fetchproductos(); // recargar lista
    } catch (error) {
      console.error("Error eliminando producto:", error);
    }
  };

  return (
    <>
      <div className="productos-container">
  <div className="productos-header">
    <h1>Productos</h1>
    <button className="btn-crear" onClick={formproductos}>Crear +</button>
  </div>
  
  <table>
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Descripcion</th>
        <th>Precio</th>
        <th>Stock</th>
        <th>Categoria</th>
        <th>Acciones</th>
      </tr>
    </thead>
    <tbody>
      {productos.map((element, index) => (
        <tr key={index}>
          <td data-label="Nombre">{element.nombre}</td>
      <td data-label="Descripción">{element.descripcion}</td>
      <td data-label="Precio">${element.precio}</td>
      <td data-label="Stock">{element.stock}</td>
      <td data-label="Categoría">{element.categoria}</td>
          <td>
            <button onClick={() => navigate(`/dashboard/productos/editar/${element._id}`)}>
              Editar
            </button>
            <button onClick={() => handdleRemove(element._id)}>Remover</button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>
    </>
  );
}
