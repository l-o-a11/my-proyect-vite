import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import productoService from "../productos/productoservi";
import "./productosfromup.css";

export default function Upproductos() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria: "",
  });

  useEffect(() => {
  const fetchProducto = async () => {
    try {
      const producto = await productoService.listar(id);
      setFormData({
        nombre: producto.nombre || "",
        descripcion: producto.descripcion || "",
        precio: producto.precio || "",
        stock: producto.stock || "",
        categoria: producto.categoria || "",
      });
    } catch (error) {
      console.error("Error cargando producto:", error);
    }
  };
  fetchProducto();
}, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await productoService.actualizar(id, formData);
      alert("Producto actualizado correctamente");
      navigate("/dashboard/productos");
    } catch (error) {
      console.error("Error actualizando producto:", error);
    }
  };

  return (
    <>
      <h1>Editar Producto</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleInputChange}
          />
        </label>
        <label>
          Descripción:
          <input
            type="text"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleInputChange}
          />
        </label>
        <label>
          Precio:
          <input
            type="number"
            name="precio"
            value={formData.precio}
            onChange={handleInputChange}
          />
        </label>
        <label>
          Stock:
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleInputChange}
          />
        </label>
        <label>
          Categoría:
          <input
            type="text"
            name="categoria"
            value={formData.categoria}
            onChange={handleInputChange}
          />
        </label>

        <button type="submit">Guardar cambios</button>
      </form>
    </>
  );
}
