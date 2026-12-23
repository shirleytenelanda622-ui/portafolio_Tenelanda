import './Navbar.css'
import gato from "../../assets/gif-programacion-gatito.gif"
import { Link } from "react-router-dom";

function Navbar(){
    return (
        <div id="incio" className="navbar">
            <div className="navbar__container">
                <img src={gato} alt="Gato programacion" />
            </div>
            <div className="navbar__present">
                <h1>MI <br /> PORTAFOLIO</h1>
                <p>Estudiante de desarrollo de software</p>
                <a href="#" className="btn__cv">Hoja de vida</a>
            </div>
            <div className="navbar__section">
                <ul>
                    <li><a href="#inicio">INICIO</a></li>
                    <li><a href="#project">PROYECTOS</a></li>
                    <li><a href="#about">SOBRE MÍ</a></li>
                    <li><a href="#contact">CONTACTO</a></li>
                    <Link to="/register">REGISTRARSE</Link>
                    <Link to="/login">INCIAR SESIÓN</Link>
                </ul>
            </div>
        </div>
    );
}

export default Navbar;