import { Link } from "react-router-dom";
import "./Login.css"
import sesion from "../assets/inicio_sesion.png"

const Login = () =>{
    return(
        <nav className="sesion__container">
            <h1>Inciar sesión</h1>
            <div className="sesion">
                <div className="sesion__form">
                    <label>Correo electronico:</label>
                    <input id="correo" type="email" placeholder="ejemplo@gmail.com"></input>
                    <label>Contraseña:</label>
                    <input id="contraseña" type="password" placeholder="Minimo 6 caracteres"></input>
                </div>
                <div className="sesion__img">
                    <img src={sesion} alt="sesion" />
                </div>
            </div>
            <Link className = "sesion__btn" to="/">Regresar</Link>
        </nav>
    )
}

export default Login