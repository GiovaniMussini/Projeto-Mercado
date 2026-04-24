import { useState, useEffect } from 'react';
import api from '../api/axios';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products/');
      setProducts(response.data);
    } catch (err) {
      setError('Erro ao carregar produtos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (loading) return <div className="main-content" style={{ textAlign: 'center' }}>Carregando produtos...</div>;
  if (error) return <div className="main-content"><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="main-content">
      <h1 className="page-title">Catálogo de Produtos</h1>
      
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Preço</th>
              <th>Categoria</th>
              <th>Corredor</th>
              <th>Data de Chegada</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>#{product.id}</td>
                <td style={{ fontWeight: 600 }}>{product.nome}</td>
                <td style={{ color: 'var(--success)', fontWeight: 600 }}>R$ {product.preco.toFixed(2)}</td>
                <td>{product.categoria}</td>
                <td>{product.corredor}</td>
                <td>{new Date(product.data_chegada).toLocaleDateString('pt-BR')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {products.length === 0 && (
        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
          Nenhum produto encontrado.
        </div>
      )}
    </div>
  );
};

export default Products;
