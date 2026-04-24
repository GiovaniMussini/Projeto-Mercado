import { useState, useEffect } from 'react';
import api from '../api/axios';

const ManageProduct = () => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    id: null,
    nome: '',
    preco: '',
    categoria: '',
    corredor: '',
    data_chegada: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products/');
      setProducts(response.data);
    } catch (err) {
      showMessage('error', 'Erro ao buscar produtos');
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSubmit = {
        nome: formData.nome,
        preco: parseFloat(formData.preco),
        categoria: formData.categoria,
        corredor: formData.corredor,
        data_chegada: formData.data_chegada
      };

      if (isEditing) {
        await api.put(`/products/${formData.id}`, dataToSubmit);
        showMessage('success', 'Produto atualizado com sucesso!');
      } else {
        await api.post('/products/', dataToSubmit);
        showMessage('success', 'Produto cadastrado com sucesso!');
      }
      resetForm();
      fetchProducts();
    } catch (err) {
      showMessage('error', err.response?.data?.detail || 'Erro ao salvar produto');
    }
  };

  const handleEdit = (product) => {
    setFormData({
      id: product.id,
      nome: product.nome,
      preco: product.preco,
      categoria: product.categoria,
      corredor: product.corredor,
      data_chegada: product.data_chegada
    });
    setIsEditing(true);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      try {
        await api.delete(`/products/${id}`);
        showMessage('success', 'Produto excluído com sucesso!');
        fetchProducts();
      } catch (err) {
        showMessage('error', 'Erro ao excluir produto');
      }
    }
  };

  const resetForm = () => {
    setFormData({ id: null, nome: '', preco: '', categoria: '', corredor: '', data_chegada: '' });
    setIsEditing(false);
  };

  return (
    <div className="main-content">
      <h1 className="page-title">Gerenciamento de Produtos</h1>

      {message.text && (
        <div className={`alert ${message.type === 'success' ? 'alert-success' : 'alert-error'}`}>
          {message.text}
        </div>
      )}

      {/* Formulário */}
      <div className="glass-panel" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem' }}>
          {isEditing ? '✏️ Editar Produto' : '➕ Novo Produto'}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label className="form-label">Nome do Produto</label>
              <input type="text" name="nome" value={formData.nome} onChange={handleInputChange} required className="input-field" placeholder="Ex: Arroz 5kg" />
            </div>
            <div className="form-group">
              <label className="form-label">Preço (R$)</label>
              <input type="number" step="0.01" name="preco" value={formData.preco} onChange={handleInputChange} required className="input-field" placeholder="0.00" />
            </div>
            <div className="form-group">
              <label className="form-label">Categoria</label>
              <input type="text" name="categoria" value={formData.categoria} onChange={handleInputChange} required className="input-field" placeholder="Ex: Alimentos Básicos" />
            </div>
            <div className="form-group">
              <label className="form-label">Corredor</label>
              <input type="text" name="corredor" value={formData.corredor} onChange={handleInputChange} required className="input-field" placeholder="Ex: A1" />
            </div>
            <div className="form-group">
              <label className="form-label">Data de Chegada</label>
              <input type="date" name="data_chegada" value={formData.data_chegada} onChange={handleInputChange} required className="input-field" />
            </div>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            {isEditing && (
              <button type="button" onClick={resetForm} className="btn btn-secondary">
                Cancelar
              </button>
            )}
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Salvar Alterações' : 'Cadastrar Produto'}
            </button>
          </div>
        </form>
      </div>

      {/* Tabela de Produtos */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nome</th>
              <th>Preço</th>
              <th>Categoria</th>
              <th>Corredor</th>
              <th>Chegada</th>
              <th>Ações</th>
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
                <td>
                  <div className="action-buttons">
                    <button onClick={() => handleEdit(product)} className="btn btn-secondary btn-small">Editar</button>
                    <button onClick={() => handleDelete(product.id)} className="btn btn-danger btn-small">Excluir</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageProduct;
