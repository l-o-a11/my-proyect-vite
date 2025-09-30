import { Routes, Route } from "react-router-dom";
import Dashboard from "../featere/Dashboard/dashboar";
import Inicio from "../featere/Dashboard/inicio/inicio";
import Productos from "../featere/Dashboard/productos/productos.jsx";
import FromProductos from "../featere/Dashboard/productos/FromProductos.jsx";
import Ordenes from "../featere/Dashboard/ordenes/ordenes.jsx";
import FromOrdenes from "../featere/Dashboard/ordenes/FormOrdenes.jsx";
import Upproductos from "../featere/Dashboard/productos/Upproductos.jsx"
import Registro from "../featere/landing/pages/auth/registro";
import Login from "../featere/landing/pages/auth/login";
export default function AppRoters() {
    return(
        
            <Routes>
                <Route path="/" element={ <Login/> } />
              <Route path="/registro" element={ <Registro /> } />
                {/* Rutas para el dashboard */}
                <Route path="/dashboard" element={ <Dashboard/> } >
                    <Route path="inicio" element={ <Inicio /> } />
                    <Route path="productos" element={ <Productos /> } />
                    <Route path="ordenes" element={ <Ordenes /> } />
                    <Route path="fromproductos" element={ <FromProductos /> } />
                    <Route path="fromOrdenes" element={ <FromOrdenes /> } />
                    <Route path="/dashboard/productos/editar/:id" element={<Upproductos />} />  
                </Route>
            </Routes>
    )
}