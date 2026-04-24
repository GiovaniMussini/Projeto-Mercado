import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="main-content">
      <h1 className="page-title">Bem-vindo, {user.nome || user.email}!</h1>
      
      <div className="metrics-grid">
        <div className="glass-panel metric-card">
          <span className="metric-title">Seu Perfil</span>
          <span className="metric-value" style={{ fontSize: '1.5rem' }}>{user.nome || '—'}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.email}</span>
        </div>

        <div className="glass-panel metric-card" style={{ borderLeftColor: 'var(--secondary)' }}>
          <span className="metric-title">Permissão</span>
          <span className="metric-value" style={{ fontSize: '1.5rem' }}>{user.role}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            {user.role === 'FUNCIONARIO' ? 'Acesso total ao sistema' : 'Visualização de produtos'}
          </span>
        </div>

        <div className="glass-panel metric-card" style={{ borderLeftColor: 'var(--success)' }}>
          <span className="metric-title">Acesso Rápido</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            <Link to="/products" className="btn btn-primary btn-small">
              → Ver Catálogo de Produtos
            </Link>
            {user.role === 'FUNCIONARIO' && (
              <Link to="/manage-products" className="btn btn-secondary btn-small">
                → Gerenciar Produtos
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
