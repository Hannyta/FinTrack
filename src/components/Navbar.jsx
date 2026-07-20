import logo from '../assets/images/logo.png';

export const Navbar = () => {
  return (
    <nav>
      <img src={logo} alt="Logo" height="80" />
        <ul>
            <li>
                <a href="#">Inicio</a>
                <a href="#">Gastos</a>
                <a href="#">Ingresos</a>
                <a href="#">Ultimos movimientos</a>
                <a href="#">Login</a>
            </li>
        </ul>
    </nav>
  )
}