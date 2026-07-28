import { Navbar } from './Navbar';
import logo from '../assets/images/logo.png';
import '../styles/components/Header.css';

export const Header = () => {
 return (
    <header className="header">
        <div className="brand">
            <img 
                className="brand-logo"
                src={logo} 
                alt="FinTrack logo"
            />
            <span>FinTrack</span>
        </div>

        <Navbar />
    </header>
 );
};