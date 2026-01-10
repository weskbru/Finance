
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';
import type { HistoricoMensal } from "../types";

/**
 * Helper para criar um blob e iniciar o download de um arquivo.
 * @param content O conteúdo do arquivo.
 * @param filename O nome do arquivo a ser baixado.
 * @param contentType O tipo MIME do conteúdo.
 */
const downloadBlob = (content: string, filename: string, contentType: string) => {
  const blob = new Blob([content], { type: contentType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Exporta um registro de histórico mensal para o formato JSON.
 * @param historyEntry O objeto de histórico a ser exportado.
 */
export const exportToJSON = (historyEntry: HistoricoMensal) => {
  const jsonString = JSON.stringify(historyEntry, null, 2);
  downloadBlob(jsonString, `relatorio-${historyEntry.mesAno}.json`, 'application/json');
};

/**
 * Exporta um registro de histórico mensal para o formato CSV.
 * O CSV conterá a lista detalhada de transações.
 * @param historyEntry O objeto de histórico a ser exportado.
 */
export const exportToCSV = (historyEntry: HistoricoMensal) => {
  const headers = ['Data', 'Descricao', 'Valor', 'Tipo'];
  const rows = historyEntry.gastosDetalhados.map(t => 
    [
      new Date(t.date).toLocaleDateString('pt-BR'),
      `"${t.description.replace(/"/g, '""')}"`, // Trata aspas na descrição
      t.amount.toFixed(2).replace('.', ','),
      t.isCreditCard ? 'Cartão de Crédito' : 'Débito/Outro'
    ].join(';')
  );
  
  const csvContent = [headers.join(';'), ...rows].join('\n');
  // Adiciona BOM para garantir a correta interpretação de caracteres no Excel
  const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
  const blob = new Blob([bom, csvContent], { type: 'text/csv;charset=utf-8;' });

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `relatorio-detalhado-${historyEntry.mesAno}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Exporta um registro de histórico mensal para um relatório em formato PDF.
 * O PDF inclui um resumo, o relatório textual e uma tabela com os gastos detalhados.
 * @param historyEntry O objeto de histórico a ser exportado.
 */
export const exportToPDF = (historyEntry: HistoricoMensal) => {
  const doc = new jsPDF();
  const { mesAno, totalGastoMes, orcamentoMensalDefinido, diferencaOrcamento, relatorioTextual, gastosDetalhados } = historyEntry;

  // --- Título ---
  doc.setFontSize(18);
  doc.text(`Relatório Financeiro Mensal - ${mesAno}`, 14, 22);

  // --- Resumo Rápido ---
  doc.setFontSize(11);
  doc.setTextColor(100);
  doc.text(`Orçamento: ${orcamentoMensalDefinido.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`, 14, 32);
  doc.text(`Total Gasto: ${totalGastoMes.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`, 14, 39);
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  // Usa valores RGB para compatibilidade com as tipagens do jsPDF
  if (diferencaOrcamento >= 0) {
    doc.setTextColor(22, 163, 74); // Verde
  } else {
    doc.setTextColor(220, 38, 38); // Vermelho
  }
  doc.text(`Resultado: ${diferencaOrcamento.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`, 14, 48);
  
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(0);

  // --- Relatório Textual ---
  doc.setFontSize(12);
  doc.text("Análise do Mês", 14, 60);
  doc.setFontSize(10);
  // Usa splitTextToSize para quebrar linhas automaticamente
  const reportLines = doc.splitTextToSize(relatorioTextual, 180); // 180 é a largura do texto
  doc.text(reportLines, 14, 68);

  // Usa lastAutoTable (definido pelo plugin) de forma segura para obter a posição Y final
  const finalY = (doc as any).lastAutoTable?.finalY || 70 + reportLines.length * 5;

  // --- Tabela de Gastos Detalhados ---
  autoTable(doc, {
    startY: finalY + 10,
    head: [['Data', 'Descrição', 'Tipo', 'Valor (R$)']],
    body: gastosDetalhados.map(t => [
      new Date(t.date).toLocaleDateString('pt-BR'),
      t.description,
      t.isCreditCard ? 'Cartão' : 'Outro',
      t.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })
    ]),
    headStyles: { fillColor: [22, 163, 74] }, // Verde
    styles: { fontSize: 9 },
  });

  doc.save(`relatorio-${historyEntry.mesAno}.pdf`);
};
