import { useNavigate } from "react-router-dom";
import { useState } from "react";
import productoService from "../productos/productoservi";
import "./productosfrom.css";

export default function FromProductos() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    categoria: "",
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Validaciones simples (ejecuta en onBlur)
  const handleBlur = (e) => {
    const { name, value } = e.target;
    let errorMsg = "";

    if (!value.trim()) {
      errorMsg = "Este campo es obligatorio";
    } else {
      if (name === "precio" && isNaN(value)) {
        errorMsg = "El precio debe ser un número";
      }
      if (name === "stock" && isNaN(value)) {
        errorMsg = "El stock debe ser un número";
      }
    }

    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const nuevoProducto = await productoService.crear(formData);
      console.log("Producto creado:", nuevoProducto);

      if (nuevoProducto._id) {
        alert("Producto creado con éxito");
        navigate("/dashboard/productos"); // vuelve al listado
      } else {
        alert("Error al crear producto");
      }
    } catch (error) {
      console.error("Error creando producto:", error);
      alert("No se pudo crear el producto");
    }
  };

  return (
    <>
      <h1>Crear Producto</h1>
      <form className="form-productos" onSubmit={handleSubmit}>
        <label>
          Nombre:
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleInputChange}
            onBlur={handleBlur}
            required
          />
          {errors.nombre && <p className="text-red-500">{errors.nombre}</p>}
        </label>

        <label>
          Descripción:
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleInputChange}
            onBlur={handleBlur}
            required
          />
          {errors.descripcion && (
            <p className="text-red-500">{errors.descripcion}</p>
          )}
        </label>

        <label>
          Precio:
          <input
            type="number"
            name="precio"
            value={formData.precio}
            onChange={handleInputChange}
            onBlur={handleBlur}
            required
          />
          {errors.precio && <p className="text-red-500">{errors.precio}</p>}
        </label>

        <label>
          Stock:
          <input
            type="number"
            name="stock"
            value={formData.stock}
            onChange={handleInputChange}
            onBlur={handleBlur}
            required
          />
          {errors.stock && <p className="text-red-500">{errors.stock}</p>}
        </label>

        <label>
          Categoría:
          <input
            type="text"
            name="categoria"
            value={formData.categoria}
            onChange={handleInputChange}
            onBlur={handleBlur}
            required
          />
          {errors.categoria && (
            <p className="text-red-500">{errors.categoria}</p>
          )}
        </label>

        <input type="submit" value="Crear Producto" />
      </form>
    </>
  );
}
