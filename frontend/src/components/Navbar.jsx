import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  if (!user) return null;

  return (
    <nav className="navbar">
      <Link to="/dashboard" className="nav-brand">
        Mercado<span>Pro</span>
      </Link>
      
      <div className="nav-links">
        <Link to="/dashboard" className="nav-link">Dashboard</Link>
        <Link to="/products" className="nav-link">Produtos</Link>
        {user.role === 'FUNCIONARIO' && (
          <Link to="/manage-products" className="nav-link">Gerenciar Produtos</Link>
        )}
      </div>

      <div className="user-info">
        <span>Olá, {user.nome || user.email}</span>
        <span className="role-badge">{user.role}</span>
        <button onClick={logout} className="btn btn-secondary btn-small">
          Sair
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
