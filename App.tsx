import React, { useState, useMemo, useEffect } from 'react';
<<<<<<< HEAD
import './index.css';// <--- IMPORTANTE: Importa o estilo que criamos
=======
import './index.css';
import { Wallet } from './src/components/icons';
>>>>>>> develop
import { AddTransactionForm } from './src/components/ExpenseForm';
import { CreditCardTracker } from './src/components/CreditCardTracker';
import { RecurringExpenses } from './src/components/RecurringExpenses';
import { TransactionList } from './src/components/TransactionList';
import { Summary } from './src/components/Summary';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { Transaction, RecurringExpense, VariableRecurringExpense, AlertSettings, CalculationSettings, HistoricoMensal } from './src/data/types';
import { VariableRecurringExpenses } from './src/components/VariableRecurringExpenses';
import { HistoryManager } from './src/components/HistoryManager';
<<<<<<< HEAD


// --- MANTENDO SUAS CONFIGURAÇÕES E LÓGICA INTACTAS ---
=======
import { Calendar } from './src/components/Calendar';
import { DayTransactionModal } from './src/components/DayTransactionModal';
import { MonthlyReport } from './src/components/MonthlyReport';
import { UserProfile } from './src/components/UserProfile';
import { RecentTransactions } from './src/components/RecentTransactions';
import { BottomNav, Tab } from './src/components/BottomNav';


>>>>>>> develop
const defaultAlertSettings: AlertSettings = {
  plannedRiskEnabled: true,
  plannedRiskThreshold: 50,
  weekendSummaryEnabled: true,
  psychologicalLimitEnabled: false,
  psychologicalLimitThreshold: 200,
  spendingVelocityEnabled: false,
  spendingVelocityPercentage: 50,
  spendingVelocityDay: 15,
  cardTooEarlyEnabled: false,
  cardTooEarlyAmount: 1000,
  cardTooEarlyDay: 15,
};

const defaultCalculationSettings: CalculationSettings = {
  incluirGastosFixos: true,
  incluirGastosPlanejados: true,
  incluirGastosCartaoCredito: true,
};

const App: React.FC = () => {
<<<<<<< HEAD
  // --- MANTENDO SEUS HOOKS ---
=======
>>>>>>> develop
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('transactions', []);
  const [recurringExpenses, setRecurringExpenses] = useLocalStorage<RecurringExpense[]>('recurringExpenses', []);
  const [variableRecurringExpenses, setVariableRecurringExpenses] = useLocalStorage<VariableRecurringExpense[]>('variableRecurringExpenses', []);
  const [creditCardLimit, setCreditCardLimit] = useLocalStorage<number>('creditCardLimit', 3000);
  const [monthlyBudget, setMonthlyBudget] = useLocalStorage<number>('monthlyBudget', 0);
  const [alertSettings, setAlertSettings] = useLocalStorage<AlertSettings>('alertSettings', defaultAlertSettings);
  const [calculationSettings, setCalculationSettings] = useLocalStorage<CalculationSettings>('calculationSettings', defaultCalculationSettings);
  const [monthlyHistory, setMonthlyHistory] = useLocalStorage<HistoricoMensal[]>('monthlyHistory', []);
<<<<<<< HEAD
  const [isAddTransactionOpen, setIsAddTransactionOpen] = useState(false);

  const [lastSummaryShownFor, setLastSummaryShownFor] = useLocalStorage<string>('lastSummaryShownFor', '');
  const [weekendSummaryData, setWeekendSummaryData] = useState<any>(null);

  // --- MANTENDO SUAS FUNÇÕES ---
  const addTransaction = (transaction: Omit<Transaction, 'id' | 'date'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now(),
      date: new Date().toISOString(),
=======
  const [userName, setUserName] = useLocalStorage<string>('userName', '');
  const [userSalary, setUserSalary] = useLocalStorage<number>('userSalary', 0);
  const [lastSummaryShownFor, setLastSummaryShownFor] = useLocalStorage<string>('lastSummaryShownFor', '');

  const [weekendSummaryData, setWeekendSummaryData] = useState<any>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isAddOpen, setIsAddOpen] = useState(false);

  const addTransaction = (transaction: Omit<Transaction, 'id'> | (Omit<Transaction, 'id'> & { date: string })) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now(),
      date: transaction.date || new Date().toISOString(),
>>>>>>> develop
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: number) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateTransaction = (updatedTransaction: Transaction) => {
    setTransactions(prev => prev.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
  };

  const addRecurringExpense = (expense: Omit<RecurringExpense, 'id'>) => {
    const newRecurring: RecurringExpense = { ...expense, id: Date.now() };
    setRecurringExpenses(prev => [...prev, newRecurring]);
  };

  const deleteRecurringExpense = (id: number) => {
    setRecurringExpenses(prev => prev.filter(exp => exp.id !== id));
  };
<<<<<<< HEAD
  
=======

>>>>>>> develop
  const addVariableRecurringExpense = (expense: Omit<VariableRecurringExpense, 'id'>) => {
    const newExpense: VariableRecurringExpense = { ...expense, id: Date.now() };
    setVariableRecurringExpenses(prev => [...prev, newExpense]);
  };

  const deleteVariableRecurringExpense = (id: number) => {
    setVariableRecurringExpenses(prev => prev.filter(exp => exp.id !== id));
  };

<<<<<<< HEAD
  // --- MANTENDO SEUS CÁLCULOS ---
=======
>>>>>>> develop
  const weekendSummaryCalculation = useMemo(() => {
    const today = new Date();
    if (today.getDay() !== 1 || !alertSettings.weekendSummaryEnabled) return null;

    const lastSunday = new Date(today);
    lastSunday.setDate(today.getDate() - 1);
    lastSunday.setHours(23, 59, 59, 999);
    const lastSundayStr = lastSunday.toISOString().split('T')[0];
<<<<<<< HEAD
    
=======

>>>>>>> develop
    if (lastSummaryShownFor === lastSundayStr) return null;

    const lastSaturday = new Date(lastSunday);
    lastSaturday.setDate(lastSunday.getDate() - 1);
    lastSaturday.setHours(0, 0, 0, 0);

    const weekendTransactions = transactions.filter(t => {
      const transactionDate = new Date(t.date);
      return transactionDate >= lastSaturday && transactionDate <= lastSunday;
    });

    if (weekendTransactions.length === 0) return { weekIdentifier: lastSundayStr, empty: true };

    const weekendTotal = weekendTransactions.reduce((sum, t) => sum + t.amount, 0);
    return { weekendTotal, weekIdentifier: lastSundayStr };
  }, [transactions, lastSummaryShownFor, alertSettings.weekendSummaryEnabled]);

  useEffect(() => {
    if (weekendSummaryCalculation && !weekendSummaryCalculation.empty) {
      setWeekendSummaryData(weekendSummaryCalculation);
    } else {
      setWeekendSummaryData(null);
    }
  }, [weekendSummaryCalculation]);

<<<<<<< HEAD
  const handleDismissWeekendSummary = () => {
    if (weekendSummaryData?.weekIdentifier) {
      setLastSummaryShownFor(weekendSummaryData.weekIdentifier);
      setWeekendSummaryData(null);
    }
  };

=======
>>>>>>> develop
  const { monthlyTotal, creditCardSpending, currentMonthTransactions, variableSpending } = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    const manualTransactionsThisMonth = transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
    });

    let calculatedTotal = 0;
    if (calculationSettings.incluirGastosFixos) {
      calculatedTotal += recurringExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    }

    manualTransactionsThisMonth.forEach(transaction => {
      if (transaction.isCreditCard && calculationSettings.incluirGastosCartaoCredito) {
        calculatedTotal += transaction.amount;
      }
      if (!transaction.isCreditCard && calculationSettings.incluirGastosPlanejados) {
        calculatedTotal += transaction.amount;
      }
    });

    const creditCardSpending = manualTransactionsThisMonth
      .filter(t => t.isCreditCard)
      .reduce((sum, t) => sum + t.amount, 0);

    const variableSpending = variableRecurringExpenses.reduce((acc, expense) => {
      const total = manualTransactionsThisMonth
        .filter(t => t.description.toLowerCase().includes(expense.name.toLowerCase()))
        .reduce((sum, t) => sum + t.amount, 0);
      acc[expense.id] = total;
      return acc;
    }, {} as Record<number, number>);

    return { monthlyTotal: calculatedTotal, creditCardSpending, currentMonthTransactions: manualTransactionsThisMonth, variableSpending };
  }, [transactions, recurringExpenses, variableRecurringExpenses, calculationSettings]);

  const activeAlerts = useMemo(() => {
    const today = new Date();
    const dayOfMonth = today.getDate();
    const alerts: any = { plannedRisk: {} };
    const freeMoney = monthlyBudget - monthlyTotal;

    if (alertSettings.plannedRiskEnabled) {
      variableRecurringExpenses.forEach(exp => {
        const spent = variableSpending[exp.id] || 0;
        if (exp.ceiling - spent <= alertSettings.plannedRiskThreshold) {
          alerts.plannedRisk[exp.id] = true;
        }
      });
    }
    if (alertSettings.psychologicalLimitEnabled && monthlyBudget > 0 && freeMoney < alertSettings.psychologicalLimitThreshold) {
      alerts.psychologicalLimit = true;
    }
    if (alertSettings.spendingVelocityEnabled && monthlyBudget > 0 && dayOfMonth <= alertSettings.spendingVelocityDay) {
      const spentPercentage = (monthlyTotal / monthlyBudget) * 100;
      if (spentPercentage >= alertSettings.spendingVelocityPercentage) {
        alerts.spendingVelocity = true;
      }
    }
    if (alertSettings.cardTooEarlyEnabled && dayOfMonth <= alertSettings.cardTooEarlyDay && creditCardSpending > alertSettings.cardTooEarlyAmount) {
      alerts.cardTooEarly = true;
    }
    return alerts;
  }, [monthlyTotal, creditCardSpending, variableSpending, variableRecurringExpenses, monthlyBudget, alertSettings]);

<<<<<<< HEAD
  // --- NOVA ESTRUTURA VISUAL (LAYOUT) ---
  return (
    <div className="app-root">
      {/* Componente Lógico (Invisível) */}
      <HistoryManager 
=======
  return (
    <div className="app-root">
      <HistoryManager
>>>>>>> develop
        allTransactions={transactions}
        recurringExpenses={recurringExpenses}
        variableRecurringExpenses={variableRecurringExpenses}
        monthlyBudget={monthlyBudget}
        calculationSettings={calculationSettings}
        history={monthlyHistory}
        setHistory={setMonthlyHistory}
      />

<<<<<<< HEAD
      
 

      {/* GRID PRINCIPAL */}
      <main className="dashboard-grid">
        
        {/* ÁREA 1: Resumo (Topo Esquerdo) */}
        <section className="area-summary card-panel">
          <Summary
            totalSpent={monthlyTotal}
            budget={monthlyBudget}
            onSetBudget={setMonthlyBudget}
            alertSettings={alertSettings}
            onSetAlertSettings={setAlertSettings}
            activeAlerts={activeAlerts}
          />
        </section>
        
        {/* ÁREA 2: Cartão (Topo Direito) */}
        <section className="area-chart card-panel">
          <CreditCardTracker 
            limit={creditCardLimit} 
            currentSpending={creditCardSpending} 
            onSetLimit={setCreditCardLimit}
            alertSettings={alertSettings}
            onSetAlertSettings={setAlertSettings}
            activeAlert={activeAlerts.cardTooEarly}
          />
        </section>

        {/* ÁREA 3: Planejamento (Coluna Esquerda Inferior) */}
        <section className="area-planning" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="card-panel">
            <VariableRecurringExpenses
              expenses={variableRecurringExpenses}
              spending={variableSpending}
              onAddExpense={addVariableRecurringExpense}
              onDeleteExpense={deleteVariableRecurringExpense}
              alertSettings={alertSettings}
              onSetAlertSettings={setAlertSettings}
              activeAlerts={activeAlerts.plannedRisk}
            />
          </div>
          
          <div className="card-panel">
            <RecurringExpenses 
              expenses={recurringExpenses}
              onAddExpense={addRecurringExpense}
              onDeleteExpense={deleteRecurringExpense}
            />
          </div>

          
        </section>

        {/* ÁREA 4: Feed (Coluna Direita Inteira) */}
        <section className="area-feed card-panel">
          <h3 style={{ marginBottom: '1rem', color: '#fff' }}>Lançamentos Recentes</h3>
          <TransactionList 
            transactions={currentMonthTransactions} 
            onDeleteTransaction={deleteTransaction}
            onUpdateTransaction={updateTransaction}
          />
        </section>
      </main>

      {/* RODAPÉ FLUTUANTE */}
      <div className="floating-bar">
        <div className="card-panel" style={{ width: '100%', maxWidth: '600px', padding: '10px' }}>
           <AddTransactionForm onAddTransaction={addTransaction} />
        </div>
      </div>
=======
      <main className="dashboard-grid">

        {/* HEADER — sempre visível */}
        <div className="card-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
          <UserProfile
            name={userName}
            onSetName={setUserName}
            salary={userSalary}
            onSetSalary={setUserSalary}
            monthlyBudget={monthlyBudget}
            creditCardLimit={creditCardLimit}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', flexShrink: 0 }}>
            <Wallet size={20} color="#005FAD" strokeWidth={2} />
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#005FAD', letterSpacing: '-0.01em' }}>TôLiso</span>
          </div>
        </div>

        {/* ABA: RESUMO */}
        {activeTab === 'home' && (
          <>
            <section className="card-panel">
              <Summary
                totalSpent={monthlyTotal}
                budget={monthlyBudget}
                onSetBudget={setMonthlyBudget}
                alertSettings={alertSettings}
                onSetAlertSettings={setAlertSettings}
                activeAlerts={activeAlerts}
              />
            </section>

            <section className="card-panel">
              <CreditCardTracker
                limit={creditCardLimit}
                currentSpending={creditCardSpending}
                onSetLimit={setCreditCardLimit}
                alertSettings={alertSettings}
                onSetAlertSettings={setAlertSettings}
                activeAlert={activeAlerts.cardTooEarly}
              />
            </section>

            <section className="card-panel">
              <RecentTransactions
                transactions={currentMonthTransactions}
                onViewAll={() => setActiveTab('transactions')}
              />
            </section>
          </>
        )}

        {/* ABA: CALENDÁRIO */}
        {activeTab === 'calendar' && (
          <section className="card-panel">
            <Calendar
              transactions={transactions}
              onSelectDay={(day, month, year) => {
                setSelectedDay(day);
                setSelectedMonth(month);
                setSelectedYear(year);
              }}
            />
          </section>
        )}

        {/* ABA: GASTOS */}
        {activeTab === 'transactions' && (
          <>
            <section className="card-panel">
              <VariableRecurringExpenses
                expenses={variableRecurringExpenses}
                spending={variableSpending}
                onAddExpense={addVariableRecurringExpense}
                onDeleteExpense={deleteVariableRecurringExpense}
                alertSettings={alertSettings}
                onSetAlertSettings={setAlertSettings}
                activeAlerts={activeAlerts.plannedRisk}
              />
            </section>

            <section className="card-panel">
              <RecurringExpenses
                expenses={recurringExpenses}
                onAddExpense={addRecurringExpense}
                onDeleteExpense={deleteRecurringExpense}
              />
            </section>

            <section className="card-panel">
              <TransactionList
                transactions={currentMonthTransactions}
                onDeleteTransaction={deleteTransaction}
                onUpdateTransaction={updateTransaction}
              />
            </section>
          </>
        )}

        {/* ABA: RELATÓRIO */}
        {activeTab === 'report' && (
          <section className="card-panel">
            <MonthlyReport
              transactions={transactions}
              recurringExpenses={recurringExpenses}
              variableRecurringExpenses={variableRecurringExpenses}
              budget={monthlyBudget}
              calculationSettings={calculationSettings}
            />
          </section>
        )}

      </main>

      {/* Modal dia — acessível do calendário */}
      <DayTransactionModal
        isOpen={selectedDay !== null}
        day={selectedDay}
        month={selectedMonth}
        year={selectedYear}
        transactions={transactions}
        onClose={() => { setSelectedDay(null); setSelectedMonth(null); setSelectedYear(null); }}
        onAddTransaction={(data) => {
          addTransaction({ amount: data.amount, description: data.description, isCreditCard: data.isCreditCard, date: data.date });
        }}
        onDeleteTransaction={deleteTransaction}
      />

      {/* Modal nova despesa — controlado pela nav */}
      <AddTransactionForm
        onAddTransaction={addTransaction}
        open={isAddOpen}
        onClose={() => setIsAddOpen(false)}
      />

      {/* Navegação inferior */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onAdd={() => setIsAddOpen(true)}
      />
>>>>>>> develop
    </div>
  );
};

<<<<<<< HEAD
export default App;
=======
export default App;
>>>>>>> develop
