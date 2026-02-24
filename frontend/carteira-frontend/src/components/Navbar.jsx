import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Wallet } from 'lucide-react';

function Navbar() {
    const location = useLocation();

    return (
        <nav className="navbar">
            <div className="navbar-brand">
                <Wallet color="#27ae60" size={30} />
                <h2>brX<span>Invest</span></h2>
            </div>
            <ul className="navbar-links">
                <li className={location.pathname === '/' ? 'active' : ''}>
                    <Link to="/">
                        <LayoutDashboard size={20} />
                        Minha Carteira
                    </Link>
                </li>
                <li className={location.pathname === '/cadastrar' ? '/active' : ''}>
                    <Link to="/cadastrar">
                        <PlusCircle size={20} />
                        Cadastrar Ativo
                    </Link>
                </li>
            </ul>
        </nav>
    );
}

export default Navbar;