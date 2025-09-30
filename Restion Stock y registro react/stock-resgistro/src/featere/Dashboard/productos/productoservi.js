const API_URL = "https://sistema-de-gesti-n-og5r.onrender.com/api";

const productoService = {
  async listar() {
    try {
      const res = await fetch(`${API_URL}/productos`);
      if (!res.ok) throw new Error("Error al obtener los productos");
      return await res.json();
    } catch (error) {
      console.error("Error en productoService.listar:", error);
      throw error;
    }
  },

  async crear(producto) {
    try {
      const res = await fetch(`${API_URL}/productos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(producto),
      });

      if (!res.ok) throw new Error("Error al crear producto");
      return await res.json();
    } catch (error) {
      console.error("Error en productoService.crear:", error);
      throw error;
    }
  },

  async eliminar(id) {
    try {
      const res = await fetch(`${API_URL}/productos/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Error al eliminar el producto");

      return await res.json();
    } catch (error) {
      console.error("Error en productoService.eliminar:", error);
      throw error;
    }
  },

  async actualizar(id, producto) {
  try {
    const res = await fetch(`${API_URL}/productos/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(producto),
    });

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Respuesta del backend:", res.status, errorText);
      throw new Error("Error al actualizar el producto");
    }

    return await res.json();
  } catch (error) {
    console.error("Error en productoService.actualizar:", error);
    throw error;
  }
},
};

export default productoService;
