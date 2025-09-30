import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { authServices } from "../services/auth.services";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  const res = await authServices.login({ email, password });
  console.log("Respuesta login:", res); 

  if (res && res.token) {   //  si existe token, el login fue exitoso
    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));

    alert("Inicio de sesión exitoso ");
    navigate("/dashboard/inicio");
  } else {
    alert(res.error?.message || "Credenciales incorrectas ");
  }
};

  return (
    <>
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email:
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <input type="submit" value="Ingresar" />
        <p>
          ¿No tienes cuenta?{" "}
          <button type="button" onClick={() => navigate("/registro")}>
            Regístrate aquí
          </button>
        </p>
      </form>
    </>
  );
}
