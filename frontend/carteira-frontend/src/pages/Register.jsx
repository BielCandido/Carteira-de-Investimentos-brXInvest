import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { Save, ArrowLeft, PlusCircle } from 'lucide-react';


function Register() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        type: 'ACAO',
        symbol: '',
        quantity: '',
        purchasePrice: '',
        purchaseDate: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('', formData);
            alert('Ativo cadastrado com sucesso!');
            navigate('/');
        } catch (error) {
            alert('Erro ao cadastrar. Verifique os dados.');
        }
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <button className="btn-back" onClick={() => navigate('/')}>
                    <ArrowLeft size={20} />
                    Voltar
                </button>
                <h1><PlusCircle size={28} color="#27ae60" /> Adicionar Novo Investimento</h1>
            </div>

            <div className="form-card">
                <form onSubmit={handleSubmit} className="register-form">
                    <div className="form-grid">
                        <div className="input-group">
                            <label>Tipo de Ativo</label>
                            <select name="type" value={formData.type} onChange={handleChange} required>
                                <option value="ACAO">Ação</option>
                                <option value="CRIPTO">Criptomoeda</option>
                                <option value="FUNDO">Fundo de Investimento</option>
                                <option value="RENDA_FIXA">Renda Fixa</option>
                                <option value="OUTRO">Outro</option>
                            </select>
                        </div>

                        <div className="input-group">
                            <label>Símbolo (Ex: BBAS3, BTC)</label>
                            <input type="text" name="symbol" value={formData.symbol} onChange={handleChange} required placeholder="Ex: ITUB4" />
                        </div>

                        <div className="input-group">
                            <label>Quantidade</label>
                            <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} required placeholder="0" />
                        </div>

                        <div className="input-group">
                            <label>Preço de Compra (R$)</label>
                            <input type="number" step="0.01" name="purchasePrice" value={formData.purchasePrice} onChange={handleChange} required placeholder="0,00" />
                        </div>

                        <div className="input-group">
                            <label>Data da Compra</label>
                            <input type="date" name="purchaseDate" value={formData.purchaseDate} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn-submit">
                            <Save size={20} />
                            Confirmar Cadastro
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Register;