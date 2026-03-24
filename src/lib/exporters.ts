
import { jsPDF } from "jspdf";
import autoTable from 'jspdf-autotable';
<<<<<<< HEAD
import type { HistoricoMensal } from "../types";
=======
import type { HistoricoMensal, Transaction, RecurringExpense } from "../data/types";
>>>>>>> develop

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
<<<<<<< HEAD
=======

/**
 * Exporta o relatório mensal atual para um arquivo PDF formatado.
 * Inclui total gasto, orçamento, breakdown por categoria e lista detalhada de transações.
 * @param transactions Lista de transações do mês
 * @param recurringExpenses Lista de despesas fixas
 * @param budget Orçamento mensal
 * @param totalSpent Total gasto no mês
 * @param categoryBreakdown Breakdown por categoria
 * @param month Mês específico (0-11), se não fornecido usa mês atual
 * @param year Ano específico, se não fornecido usa ano atual
 */
export const exportCurrentMonthToPDF = (
  transactions: Transaction[],
  recurringExpenses: RecurringExpense[],
  budget: number,
  totalSpent: number,
  categoryBreakdown: Array<{ name: string; amount: number; icon: string }>,
  month?: number,
  year?: number
) => {
  const doc = new jsPDF();
  const now = new Date();
  const targetMonth = month ?? now.getMonth();
  const targetYear = year ?? now.getFullYear();
  
  const reportDate = new Date(targetYear, targetMonth);
  const monthYear = reportDate.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });
  const remaining = budget - totalSpent;

  // --- Título ---
  doc.setFontSize(18);
  doc.setFont('helvetica', 'bold');
  doc.text(`Relatório de Despesas - ${monthYear}`, 14, 22);

  // --- Data de Geração ---
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(150);
  doc.text(`Gerado em ${now.toLocaleDateString('pt-BR')} às ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`, 14, 29);

  // --- Resumo Financeiro ---
  doc.setFontSize(11);
  doc.setTextColor(0);
  doc.setFont('helvetica', 'bold');
  doc.text('RESUMO FINANCEIRO', 14, 40);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  const startY = 48;
  const lineHeight = 7;

  doc.text(`Orçamento Mensal: ${budget.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`, 14, startY);
  doc.text(`Total Gasto: ${totalSpent.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`, 14, startY + lineHeight);

  // Resultado com cor
  doc.setFont('helvetica', 'bold');
  if (remaining >= 0) {
    doc.setTextColor(22, 163, 74); // Verde
    doc.text(`Saldo: +${remaining.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`, 14, startY + lineHeight * 2);
  } else {
    doc.setTextColor(220, 38, 38); // Vermelho
    doc.text(`Déficit: ${remaining.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`, 14, startY + lineHeight * 2);
  }

  // --- Percentual Utilizado ---
  doc.setTextColor(0);
  doc.setFont('helvetica', 'normal');
  const percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;
  doc.text(`Percentual Utilizado: ${percentage.toFixed(1)}%`, 14, startY + lineHeight * 3);

  // --- Breakdown por Categoria ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('DESPESAS POR CATEGORIA', 14, startY + lineHeight * 5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  
  let categoryY = startY + lineHeight * 6;
  categoryBreakdown.forEach((cat, index) => {
    if (categoryY > 200) {
      doc.addPage();
      categoryY = 20;
    }
    
    const catPercentage = totalSpent > 0 ? (cat.amount / totalSpent) * 100 : 0;
    doc.text(`${cat.icon} ${cat.name}`, 14, categoryY);
    doc.text(
      `${cat.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} (${catPercentage.toFixed(1)}%)`,
      100,
      categoryY
    );
    categoryY += lineHeight;
  });

  // --- Tabela de Transações Detalhadas ---
  const tableStartY = categoryY + 5;

  if (transactions.length > 0) {
    autoTable(doc, {
      startY: tableStartY,
      head: [['Data', 'Descrição', 'Tipo', 'Valor (R$)']],
      body: transactions
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .map(t => [
          new Date(t.date).toLocaleDateString('pt-BR'),
          t.description || '-',
          t.isCreditCard ? 'Cartão' : 'Débito',
          t.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
        ]),
      headStyles: {
        fillColor: [59, 130, 246], // Azul
        textColor: 255,
        fontStyle: 'bold',
        halign: 'left',
      },
      bodyStyles: {
        textColor: 0,
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245],
      },
      styles: { fontSize: 9 },
      columnStyles: {
        0: { cellWidth: 30 },
        1: { cellWidth: 80 },
        2: { cellWidth: 35 },
        3: { cellWidth: 35, halign: 'right' },
      },
      margin: 14,
    });
  }

  // --- Rodapé ---
  const pageCount = (doc as any).internal.pages.length;
  for (let i = 1; i < pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(150);
    doc.text(`Página ${i}`, 200, 290, { align: 'right' });
  }

  // Salvar PDF
  const filename = `relatorio-despesas-${monthYear.replace(' ', '-')}.pdf`;
  doc.save(filename);
};
>>>>>>> develop
