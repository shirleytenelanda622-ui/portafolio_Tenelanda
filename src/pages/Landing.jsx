import About from "../componentes/About/About"
import Footer from "../componentes/Footer/Footer"
import Hero from "../componentes/Hero/Hero"
import Navbar from "../componentes/Navbar/Navbar"

const Landing = () =>{
    return(
        <>
            <Navbar/>
            <About />
            <Hero />
            <Footer />
        </>
    )
}

export default Landing