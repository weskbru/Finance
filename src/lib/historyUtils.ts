
import type { HistoricoMensal, Transaction, RecurringExpense, VariableRecurringExpense, CalculationSettings, ResumoCategoria } from '../types';

/**
 * Função pura para gerar um relatório textual estruturado a partir de um registro de histórico mensal.
 * @param historyEntry O objeto de histórico mensal a ser analisado.
 * @returns Uma string formatada contendo a análise completa do mês.
 */
export const generateTextualReport = (historyEntry: HistoricoMensal): string => {
  const { 
    mesAno, 
    totalGastoMes, 
    orcamentoMensalDefinido, 
    diferencaOrcamento, 
    resumoPorCategoria 
  } = historyEntry;
  
  const formatCurrency = (value: number) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

  // --- 1. Resumo Executivo ---
  const conclusao = diferencaOrcamento >= 0 
    ? `O mês terminou positivo, com uma economia de ${formatCurrency(diferencaOrcamento)}.`
    : `O mês terminou com um estouro de ${formatCurrency(Math.abs(diferencaOrcamento))} em relação ao orçamento.`;
  
  const resumoExecutivo = `
Relatório Financeiro de ${mesAno}
---------------------------------
Resumo Executivo:
O mês fechou com um gasto total de ${formatCurrency(totalGastoMes)}.
${orcamentoMensalDefinido > 0 ? `Comparado ao orçamento de ${formatCurrency(orcamentoMensalDefinido)}, ${conclusao}` : 'Nenhum orçamento foi definido para este mês.'}
`;

  // --- 2. Análise de Orçamento ---
  const analiseOrcamento = orcamentoMensalDefinido > 0 ? `
Análise de Orçamento:
- Orçamento Definido: ${formatCurrency(orcamentoMensalDefinido)}
- Gasto Real: ${formatCurrency(totalGastoMes)}
- Resultado: ${formatCurrency(diferencaOrcamento)} (${diferencaOrcamento >= 0 ? 'Economia' : 'Estouro'})
` : '';

  // --- 3. Análise de Categorias e Excessos ---
  const excessos = resumoPorCategoria.filter(c => c.excedente > 0);
  let analiseExcessos = '\nPrincipais Excessos de Gastos Planejados:\n';
  if (excessos.length > 0) {
    excessos.forEach(c => {
      const impacto = totalGastoMes > 0 ? (c.excedente / totalGastoMes * 100).toFixed(1) : '0.0';
      analiseExcessos += `- Categoria "${c.nome}": Excedeu o teto de ${formatCurrency(c.teto)} em ${formatCurrency(c.excedente)}. (Impacto de ${impacto}% no gasto total)\n`;
    });
  } else {
    analiseExcessos += '- Nenhum dos tetos de gastos planejados foi ultrapassado. Ótimo controle!\n';
  }
  
  // --- 4. Destaques Positivos ---
  const economias = resumoPorCategoria.filter(c => c.teto > 0 && (c.teto - c.gasto) > 0);
  let destaquesPositivos = '\nDestaques Positivos (Economias):\n';
  if (economias.length > 0) {
    economias.forEach(c => {
      destaquesPositivos += `- Categoria "${c.nome}": Economia de ${formatCurrency(c.teto - c.gasto)} em relação ao teto.\n`;
    });
  } else {
    destaquesPositivos += '- Nenhuma economia específica em categorias planejadas foi registrada.\n';
  }

  // --- 5. Conclusão Final ---
  const conclusaoFinal = `
Conclusão:
O mês de ${mesAno} demonstra um resultado financeiro que requer atenção nos pontos de excesso, mas também celebra as economias realizadas.
Recomenda-se revisar os tetos das categorias que estouraram para ajustar o planejamento futuro.
`;

  return `${resumoExecutivo}${analiseOrcamento}${analiseExcessos}${destaquesPositivos}${conclusaoFinal}`;
};


/**
 * Função pura para gerar um objeto de histórico mensal completo para um determinado mês e ano.
 * Realiza todos os cálculos e agregações necessários para criar um "snapshot" imutável do período.
 * @param year Ano do mês a ser processado.
 * @param month Mês do ano a ser processado (0-11).
 * @param allTransactions Lista completa de todas as transações do usuário.
 * @param recurringExpenses Lista de despesas fixas.
 * @param variableRecurringExpenses Lista de despesas planejadas com teto.
 * @param monthlyBudget O orçamento definido para o mês.
 * @param calculationSettings As regras de cálculo vigentes no momento do fechamento.
 * @returns Um objeto HistoricoMensal completo.
 */
export const generateMonthlyHistory = (
  year: number,
  month: number, // 0-11
  allTransactions: Transaction[],
  recurringExpenses: RecurringExpense[],
  variableRecurringExpenses: VariableRecurringExpense[],
  monthlyBudget: number,
  calculationSettings: CalculationSettings
): HistoricoMensal => {
  // 1. Filtrar transações para o mês específico.
  const gastosDetalhados = allTransactions.filter(t => {
    const tDate = new Date(t.date);
    return tDate.getFullYear() === year && tDate.getMonth() === month;
  });

  // 2. Calcular o total de gastos do mês usando as configurações daquele período.
  // Importante: O cálculo do total para o histórico deve refletir a realidade daquele mês,
  // o que inclui as despesas fixas daquele período, mesmo que não sejam "transações".
  let totalGastoMes = 0;
  if (calculationSettings.incluirGastosFixos) {
    totalGastoMes += recurringExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  }
  gastosDetalhados.forEach(t => {
    if (t.isCreditCard && calculationSettings.incluirGastosCartaoCredito) {
      totalGastoMes += t.amount;
    }
    if (!t.isCreditCard && calculationSettings.incluirGastosPlanejados) {
      totalGastoMes += t.amount;
    }
  });

  // 3. Gerar resumo por categoria.
  const resumoPorCategoria: ResumoCategoria[] = variableRecurringExpenses.map(exp => {
    const gasto = gastosDetalhados
      .filter(t => t.description.toLowerCase().includes(exp.name.toLowerCase()))
      .reduce((sum, t) => sum + t.amount, 0);
    const excedente = Math.max(0, gasto - exp.ceiling);
    return { nome: exp.name, teto: exp.ceiling, gasto, excedente };
  });

  // 4. Montar o objeto de histórico.
  const mesAno = `${year}-${String(month + 1).padStart(2, '0')}`;
  const orcamentoMensalDefinido = monthlyBudget;
  const diferencaOrcamento = orcamentoMensalDefinido - totalGastoMes;
  
  const historyEntry: Omit<HistoricoMensal, 'relatorioTextual'> = {
    mesAno,
    totalGastoMes,
    orcamentoMensalDefinido,
    diferencaOrcamento,
    configuracoesDoMes: { ...calculationSettings },
    resumoPorCategoria,
    gastosDetalhados,
  };
  
  // 5. Gerar o relatório textual e finalizar o objeto.
  const relatorioTextual = generateTextualReport(historyEntry as HistoricoMensal);

  return { ...historyEntry, relatorioTextual };
};
