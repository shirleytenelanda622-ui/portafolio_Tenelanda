import './About.css'
import programadora from '../../assets/programando.png'

function About(){
    return (
        <section id="about" className="about">
            <div className="about__container">
                <h2>Acerca de mí</h2>
                <p>Soy estudiante de Tecnología en Desarrollo de Software y mi meta es continuar mi formación hasta obtener la ingeniería. Me apasiona crear aplicaciones web y darles un estilo propio: disfruto cuidar el diseño, la estética y cada detalle visual, porque me encanta ser creativa y decorar.
                    Manejo lenguajes como Python, Java y CSS, entre otros, y estoy en constante aprendizaje de nuevas tecnologías y lenguajes de programación. Disfruto los proyectos que me retan a crecer tanto en lo técnico como en lo creativo.</p>
                <a href="#" className="btn__gitHub">Visitar GitHub</a>
            </div>
            <div className="about__img">
                <img src={programadora} alt="programando" />
            </div>
        </section>
    )
}
export default About;