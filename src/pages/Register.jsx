import { Link } from "react-router-dom";
import "./Register.css"
import registro from "../assets/icono_registro.png"

const Register = () =>{
    return(
        <nav className="register__container">
            <h1>Registrarse</h1>
            <div className="registro">
                <div className="register__form">
                    <label>Nombre:</label>
                    <input id= "nombre" type="text" placeholder="Ingresar el nombre"></input>
                    <label>Apellido:</label>
                    <input id="apellido" type="text" placeholder="Ingrese el apellido"></input>
                    <label>Correo electronico:</label>
                    <input id="correo" type="email" placeholder="ejemplo@gmail.com"></input>
                    <label>Contraseña:</label>
                    <input id="contraseña" type="password" placeholder="Minimo 6 caracteres"></input>
                    <label>Confirmar contraseña:</label>
                    <input id="confirmar" type="password" placeholder="Repetir la contraseña"></input>
                </div>
                <div className="register__img">
                    <img src={registro} alt="registro" />
                </div>
            </div>
            <Link className = "register__btn" to="/">Regresar</Link>
        </nav>
    )
}

export default Register