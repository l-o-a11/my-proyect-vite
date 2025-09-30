const API_URL = "https://sistema-de-gesti-n-og5r.onrender.com/api";

const Ordeneservice = {
  async listar() {
    try {
      const res = await fetch(`${API_URL}/orders`);
      if (!res.ok) throw new Error("Error al obtener los órdenes");
      return await res.json();
    } catch (error) {
      console.error("Error en Ordeneservice.listar:", error);
      throw error;
    }
  },

  async crear(order) {
    try {
      const res = await fetch(`${API_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      });

      if (!res.ok) throw new Error("Error al crear orden");
      return await res.json();
    } catch (error) {
      console.error("Error en Ordeneservice.crear:", error);
      throw error;
    }
  },

  async actualizar(id, order) {
    try {
      const res = await fetch(`${API_URL}/orders/${id}/cancel`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Respuesta del backend:", res.status, errorText);
        throw new Error("Error al actualizar la orden");
      }

      return await res.json();
    } catch (error) {
      console.error("Error en Ordeneservice.actualizar:", error);
      throw error;
    }
  },
};

export default Ordeneservice;
