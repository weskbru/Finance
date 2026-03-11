
import React, { useEffect } from 'react';
import type { Transaction, RecurringExpense, VariableRecurringExpense, CalculationSettings, HistoricoMensal } from '../data/types';
import { generateMonthlyHistory } from '../lib/historyUtils';

interface HistoryManagerProps {
  allTransactions: Transaction[];
  recurringExpenses: RecurringExpense[];
  variableRecurringExpenses: VariableRecurringExpense[];
  monthlyBudget: number;
  calculationSettings: CalculationSettings;
  history: HistoricoMensal[];
  setHistory: React.Dispatch<React.SetStateAction<HistoricoMensal[]>>;
}

/**
 * Componente não visual (não renderiza nada na tela) responsável por:
 * 1. Detectar o fim de um mês e acionar o processo de arquivamento (snapshot).
 * 2. Gerar o objeto de histórico para o mês fechado, incluindo todos os cálculos e relatórios.
 * 3. Salvar o histórico de forma persistente.
 */
export const HistoryManager: React.FC<HistoryManagerProps> = ({
  allTransactions,
  recurringExpenses,
  variableRecurringExpenses,
  monthlyBudget,
  calculationSettings,
  history,
  setHistory
}) => {

  useEffect(() => {
    /**
     * Função para arquivar um mês específico.
     * Ela reúne todos os dados necessários, gera o snapshot e o salva no estado de histórico.
     * Esta função é o coração do sistema de congelamento de dados.
     */
    const archiveMonth = (year: number, month: number) => {
      const mesAno = `${year}-${String(month + 1).padStart(2, '0')}`;
      
      // Previne a duplicação de registros de histórico para o mesmo mês.
      if (history.some(h => h.mesAno === mesAno)) {
        // console.log(`[History] O mês ${mesAno} já foi arquivado.`);
        return;
      }

      console.log(`[History] Arquivando o mês ${mesAno}...`);

      const newHistoryEntry = generateMonthlyHistory(
        year,
        month,
        allTransactions,
        recurringExpenses,
        variableRecurringExpenses,
        monthlyBudget,
        calculationSettings
      );
      
      // Só adiciona ao histórico se houve transações naquele mês ou se havia um orçamento.
      if (newHistoryEntry.gastosDetalhados.length > 0 || newHistoryEntry.orcamentoMensalDefinido > 0) {
        setHistory(prevHistory => [...prevHistory, newHistoryEntry].sort((a, b) => b.mesAno.localeCompare(a.mesAno)));
        console.log(`[History] Mês ${mesAno} arquivado com sucesso.`);
      } else {
        console.log(`[History] Mês ${mesAno} ignorado por não conter transações ou orçamento.`);
      }
    };

    /**
     * Lógica para determinar quais meses precisam ser arquivados.
     * Itera desde a primeira transação registrada até o mês anterior ao atual,
     * garantindo que todos os meses passados e concluídos sejam processados.
     */
    const checkForArchivableMonths = () => {
      if (allTransactions.length === 0) return;

      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth();

      // Encontra a data da primeira transação para saber por onde começar a arquivar.
      const firstTransactionDate = allTransactions.reduce((oldest, t) => {
          const tDate = new Date(t.date);
          return tDate < oldest ? tDate : oldest;
      }, new Date());

      let date = new Date(firstTransactionDate.getFullYear(), firstTransactionDate.getMonth(), 1);
      
      // Itera do primeiro mês com dados até o mês anterior ao atual.
      while (date.getFullYear() < currentYear || (date.getFullYear() === currentYear && date.getMonth() < currentMonth)) {
        archiveMonth(date.getFullYear(), date.getMonth());
        // Avança para o próximo mês.
        date.setMonth(date.getMonth() + 1);
      }
    };

    checkForArchivableMonths();
    
  }, [allTransactions, recurringExpenses, variableRecurringExpenses, monthlyBudget, calculationSettings, history, setHistory]);

  // Este componente não renderiza nenhum elemento visual.
  return null;
};
