import { Outlet, Link } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <>
      <ul>
        <li><Link to="/dashboard/inicio">Inicio</Link></li>
        <li><Link to="/dashboard/productos">Productos</Link></li>
        <li><Link to="/dashboard/ordenes">Ordenes</Link></li>

      </ul>
      <main className="main-content">
        <div className="content-wrapper">
          <Outlet />
        </div>
      </main>
    </>
  );
}
