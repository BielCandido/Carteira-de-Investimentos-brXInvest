import { useState, useEffect } from 'react';
import { api } from '../api';
import { TrendingUp, PieChart, Trash2, RefreshCw, FileText } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

function Home() {
    const [investments, setInvestments] = useState([]);
    const [summary, setSummary] = useState(null);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const resList = await api.get('');
            setInvestments(resList.data);

            const resSummary = await api.get('/summary');
            setSummary(resSummary.data);
        } catch (error) {
            console.error("Erro ao buscar dados", error);
        }
    };

    // Função para gerar o relatório em PDF
    const generatePDF = () => {
        // Verifica se os dados existem antes de tentar criar o PDF
        if (!summary || investments.length === 0) {
            alert("Aguarde o carregamento dos dados para gerar o relatório.");
            return;
        }

        try {
            const doc = new jsPDF();

            // Título e Estilo do Cabeçalho
            doc.setFontSize(18);
            doc.setTextColor(39, 174, 96); // Verde brXInvest
            doc.text('brXInvest - Relatório de Investimentos', 14, 22);

            // Linha divisória
            doc.setDrawColor(200, 200, 200);
            doc.line(14, 25, 196, 25);

            // Dados do Resumo
            doc.setFontSize(11);
            doc.setTextColor(40, 40, 40);
            doc.text(`Património Total: ${formatCurrency(summary.totalInvested)}`, 14, 35);
            doc.text(`Quantidade de Ativos: ${summary.assetCount}`, 14, 41);
            doc.text(`Data de Emissão: ${new Date().toLocaleDateString('pt-BR')}`, 14, 47);

            // Mapeamento dos dados para a tabela
            const tableColumn = ["Ativo", "Tipo", "Qtd", "Preço Compra", "Preço Atual", "Lucro/Prej."];
            const tableRows = investments.map(inv => [
                inv.symbol,
                inv.type,
                inv.quantity,
                formatCurrency(inv.purchasePrice),
                formatCurrency(inv.currentPrice),
                `${inv.profitLoss >= 0 ? '+' : ''}${formatCurrency(inv.profitLoss)}`
            ]);

            // Gerar a tabela com o plugin autoTable
            autoTable(doc, {
                head: [tableColumn],
                body: tableRows,
                startY: 55,
                theme: 'grid',
                headStyles: { fillColor: [39, 174, 96], fontSize: 10 },
                columnStyles: {
                    5: { fontStyle: 'bold' }
                }
            });

            // Salva o arquivo com a data atual no nome
            doc.save(`Relatorio_brXInvest_${new Date().toISOString().split('T')[0]}.pdf`);
            console.log("PDF Gerado com sucesso!");

        } catch (error) {
            console.error("Erro ao gerar PDF:", error);
            alert("Erro técnico ao gerar o PDF. Verifica se as bibliotecas jspdf e jspdf-autotable estão instaladas corretamente.");
        }
    };
    const handleSimulatePrice = async (id, currentPrice) => {
        const variation = (Math.random() * 0.1 - 0.05);
        const newPrice = currentPrice * (1 + variation);

        try {
            await api.patch(`/${id}/price`, { currentPrice: newPrice });
            fetchData();
        } catch (error) {
            alert("Erro ao simular oscilação de preço.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Tem certeza que deseja remover este ativo?")) {
            try {
                await api.delete(`/${id}`);
                fetchData();
            } catch (error) {
                alert("Erro ao remover o ativo.");
            }
        }
    };

    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    return (
        <div className="page-container">
            <div className="page-header">
                <h1>Visão Geral da Carteira</h1>
                <button className="btn-pdf" onClick={generatePDF}>
                    <FileText size={20} />
                    Exportar PDF
                </button>
            </div>

            {summary && (
                <div className="summary-cards">
                    <div className="card">
                        <div className="card-header">
                            <h3>Valor Total Atual</h3>
                            <TrendingUp size={22} color="#27ae60"/>
                        </div>
                        <h2>{formatCurrency(summary.totalInvested)}</h2>
                    </div>

                    <div className="card">
                        <div className="card-header">
                            <h3>Total de Ativos</h3>
                            <PieChart size={22} color="#27ae60"/>
                        </div>
                        <h2>{summary.assetCount}</h2>
                    </div>
                </div>
            )}

            <div className="table-section">
                <h2>Meus Ativos</h2>
                <table>
                    <thead>
                    <tr>
                        <th>Símbolo</th>
                        <th>Quantidade</th>
                        <th>Preço Compra</th>
                        <th>Preço Atual</th>
                        <th>Lucro/Prejuízo</th>
                        <th>Ações</th>
                    </tr>
                    </thead>
                    <tbody>
                    {investments.map((inv) => (
                        <tr key={inv.id}>
                            <td><strong>{inv.symbol}</strong> <span className="badge">{inv.type}</span></td>
                            <td>{inv.quantity}</td>
                            <td>{formatCurrency(inv.purchasePrice)}</td>
                            <td>{formatCurrency(inv.currentPrice)}</td>
                            <td style={{
                                color: inv.profitLoss >= 0 ? '#27ae60' : '#e53e3e',
                                fontStyle: 'italic',
                                fontWeight: 'bold'
                            }}>
                                {inv.profitLoss >= 0 ? '+' : ''}{formatCurrency(inv.profitLoss)}
                            </td>
                            <td className="table-actions">
                                <button className="btn-simulate" onClick={() => handleSimulatePrice(inv.id, inv.currentPrice)}>
                                    <RefreshCw size={14} /> Oscilar
                                </button>
                                <button className="btn-delete" onClick={() => handleDelete(inv.id)}>
                                    <Trash2 size={14} />
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Home;