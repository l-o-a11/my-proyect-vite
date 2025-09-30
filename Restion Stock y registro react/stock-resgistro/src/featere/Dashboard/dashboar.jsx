import { Outlet, Link } from "react-router-dom";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
export default function Dashboard() {
  const navigate = useNavigate();
  const handleLogout = () => {

    localStorage.removeItem("user"); 
    navigate("/"); 
  };
  return (
    <>
      <ul>
        <li><Link to="/dashboard/inicio">Inicio</Link></li>
        <li><Link to="/dashboard/productos">Productos</Link></li>
        <li><Link to="/dashboard/ordenes">Ordenes</Link></li>
        <li>
          <button onClick={handleLogout} className="logout-button">
            Cerrar sección
          </button>
        </li>
      </ul>
      <main className="main-content">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
    </>
  );
}
