import './Footer.css'

function Footer(){
    return (
        <nav id = "contact" className="footer">
            <div className="contact__container">
                <p className='footer__contact'>Contáctame</p>
                <div className="footer__iconos">
                    <a href="#" className="fab fa-facebook"></a>
                    <a href="#" className="fab fa-x-twitter"></a>
                    <a href="#" className="fab fa-github"></a>
                    <a href="#" className="fab fa-whatsapp"></a>
                </div>
                <p className="footer__copy">Derechos reservados &copy; ShirleyTenelanda</p>
            </div>
        </nav>
    )
}
export default Footer;