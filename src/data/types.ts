
export interface Transaction {
  id: number;
  amount: number;
  description: string;
  date: string;
  isCreditCard: boolean;
}

export interface RecurringExpense {
  id: number;
  amount: number;
  description: string;
}

export interface VariableRecurringExpense {
  id: number;
  name: string;
  ceiling: number;
}

export interface AlertSettings {
  // Planned Expense Risk
  plannedRiskEnabled: boolean;
  plannedRiskThreshold: number; // R$ value

  // Weekend Summary
  weekendSummaryEnabled: boolean;

  // Free Money Psychological Limit
  psychologicalLimitEnabled: boolean;
  psychologicalLimitThreshold: number; // R$ value

  // Spending Velocity
  spendingVelocityEnabled: boolean;
  spendingVelocityPercentage: number; // % of budget
  spendingVelocityDay: number; // Day of the month

  // Credit Card Too Early
  cardTooEarlyEnabled: boolean;
  cardTooEarlyAmount: number; // R$ value
  cardTooEarlyDay: number; // Day of the month
}

/**
 * Define a estrutura para as regras de cálculo do total mensal.
 * Cada flag controla a inclusão de uma categoria de gasto no cálculo principal.
 */
export interface CalculationSettings {
  // Controla se os gastos fixos (recorrentes) devem ser incluídos no total.
  incluirGastosFixos: boolean;
  
  // Controla se os gastos manuais que NÃO são de cartão de crédito devem ser incluídos.
  // "Planejados" aqui se refere a todos os lançamentos que não são fixos ou de cartão.
  incluirGastosPlanejados: boolean;

  // Controla se os gastos feitos no cartão de crédito devem ser incluídos no total.
  incluirGastosCartaoCredito: boolean;
}

/**
 * Representa o resumo de gastos para uma categoria específica dentro de um mês.
 * Usado no relatório de histórico para detalhar onde o dinheiro foi gasto.
 */
export interface ResumoCategoria {
  nome: string;
  // O teto de gastos definido para a categoria no momento do fechamento do mês.
  teto: number;
  // O total efetivamente gasto na categoria durante o mês.
  gasto: number;
  // O valor que excedeu o teto (gasto - teto). Será 0 se não houver excesso.
  excedente: number;
}

/**
 * Define a estrutura de um "snapshot" financeiro imutável para um mês específico.
 * Contém todos os dados relevantes, configurações e cálculos para aquele período,
 * garantindo a integridade e a confiabilidade do histórico.
 */
export interface HistoricoMensal {
  // Identificador único do mês no formato 'AAAA-MM'.
  mesAno: string;
  // O total de gastos consolidados para o mês, calculado com base nas regras vigentes no período.
  totalGastoMes: number;
  // O valor do orçamento mensal que foi definido para aquele período.
  orcamentoMensalDefinido: number;
  // A diferença entre o orçamento e o total gasto (orcamento - totalGasto).
  // Um valor positivo indica economia, enquanto um negativo indica estouro.
  diferencaOrcamento: number;
  // Um registro imutável das configurações de cálculo ativas durante o fechamento do mês.
  configuracoesDoMes: CalculationSettings;
  // Uma lista de resumos, detalhando os gastos por cada categoria planejada.
  resumoPorCategoria: ResumoCategoria[];
  // A lista completa e detalhada de todas as transações que ocorreram no mês.
  gastosDetalhados: Transaction[];
  // O relatório textual gerado, contendo a análise e conclusões sobre o mês.
  relatorioTextual: string;
}