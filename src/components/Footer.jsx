import '../styles/components/Footer.css'

export const Footer = () => {
    return (
        <footer className="footer">
            <p>© {new Date().getFullYear()} <strong>FinTrack</strong> · Todos los derechos reservados · v1.0</p>
        
             <nav>
                <a href="/privacy">Privacidad</a>
                <a href="/terms">Términos</a>
                <a href="/about">Acerca de</a>
            </nav>
        </footer>
    )
};