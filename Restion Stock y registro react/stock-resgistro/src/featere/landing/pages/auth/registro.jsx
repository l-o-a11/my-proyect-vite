import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Registro.css";
import { authServices } from "../services/auth.services";

export default function Registro() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    rol: "Vendedor",
  });
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    let errorMsg = "";

    if (name === "nombre") {
      if (value.trim().length < 4 || value.trim().length > 20) {
        errorMsg = "El nombre debe tener al menos 4 a 20 caracteres";
      }
    }

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        errorMsg = "El correo no es válido";
      }else if (value.length < 8 || value.length > 50) {
    errorMsg = "El correo debe tener entre 8 y 50 caracteres";
  }
    }

    if (name === "password") {
      if (value.length < 4) {
        errorMsg = "La contraseña debe tener al menos 8 caracteres";
      }
    }

    setErrors((prev) => ({
      ...prev,
      [name]: errorMsg,
    }));
  };

  const getPasswordStrength = (password) => {
    if (password.length === 0) return 0;
    if (password.length < 6) return 1;
    if (password.length < 8) return 2;
    if (password.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/))
      return 4;
    return 3;
  };

  const passwordStrength = getPasswordStrength(formData.password);
  const strengthColors = [
    "bg-gray-200",
    "bg-red-400",
    "bg-yellow-400",
    "bg-blue-400",
    "bg-green-400",
  ];
  const strengthLabels = ["", "Débil", "Regular", "Buena", "Fuerte"];

  const returnLogin = () => {
    navigate("/");
  };

  const handdleSubmit = async (e) => {
  e.preventDefault();

  const data = await authServices.register(formData);
  if (data && data._id) {  //  el usuario se creó correctamente
    setTimeout(() => {
      navigate("/"); // redirige al login
    }, 1500);
  } else {
    alert(data.error?.error || "Error en el registro ");
  }
};

  return (
    <>
      <h1>Registro</h1>
      <form onSubmit={handdleSubmit}>
        <div>
          <label>
            Nombre:
            <input
              id="nombre"
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              placeholder="Tu nombre completo"
            />
            {errors.nombre && (
              <p className="text-red-500 text-sm">{errors.nombre}</p>
            )}
          </label>

          <label>
            Email:
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              onBlur={handleBlur}
              placeholder="tu@email.com"
              required
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </label>

          <label>
            Password:
            <input
              id="password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              onBlur={handleBlur}
              required
              placeholder="••••••••"
            />
            {errors.password && (
              <p className="text-red-500 text-sm">{errors.password}</p>
            )}
          </label>

          {formData.password && (
            <div className="mt-2">
              <div className="flex space-x-1 mb-1">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`h-1 w-1/4 rounded-full transition-colors duration-200 ${
                      passwordStrength >= level
                        ? strengthColors[passwordStrength]
                        : "bg-gray-200"
                    }`}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-600">
                Fortaleza:{" "}
                <span className="font-medium">
                  {strengthLabels[passwordStrength]}
                </span>
              </p>
            </div>
          )}
        </div>

        <input type="submit" value="Enviar" />

        <div className="text-center">
          <p className="text-sm text-gray-600">
            ¿Ya tienes cuenta?{" "}
            <button
              type="button"
              onClick={returnLogin}
              className="font-medium text-emerald-600 hover:text-emerald-500 transition-colors"
            >
              Inicia sesión aquí
            </button>
          </p>
        </div>
      </form>
    </>
  );
}
