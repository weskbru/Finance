import React, { useMemo, useState } from 'react';
import {
  ChevronLeft, ChevronRight, Calendar, Download,
  TrendingUp, RefreshCw, CreditCard, Banknote, Info,
} from './icons';
import type { Transaction, RecurringExpense, VariableRecurringExpense, CalculationSettings } from '../data/types';
import { exportCurrentMonthToPDF } from '../lib/exporters';

interface MonthlyReportProps {
  transactions: Transaction[];
  recurringExpenses: RecurringExpense[];
  variableRecurringExpenses: VariableRecurringExpense[];
  budget: number;
  calculationSettings: CalculationSettings;
}

export const MonthlyReport: React.FC<MonthlyReportProps> = ({
  transactions, recurringExpenses, variableRecurringExpenses, budget, calculationSettings,
}) => {
  const today = new Date();
  const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());

  const reportData = useMemo(() => {
    const monthTransactions = transactions.filter(t => {
      const tDate = new Date(t.date);
      return tDate.getMonth() === selectedMonth && tDate.getFullYear() === selectedYear;
    });
    const creditCardSpending = monthTransactions.filter(t => t.isCreditCard).reduce((sum, t) => sum + t.amount, 0);
    const debitSpending     = monthTransactions.filter(t => !t.isCreditCard).reduce((sum, t) => sum + t.amount, 0);
    const fixedSpending     = recurringExpenses.reduce((sum, exp) => sum + exp.amount, 0);

    let totalSpent = 0;
    if (calculationSettings.incluirGastosFixos)          totalSpent += fixedSpending;
    if (calculationSettings.incluirGastosPlanejados)     totalSpent += debitSpending;
    if (calculationSettings.incluirGastosCartaoCredito)  totalSpent += creditCardSpending;

    const variableSpending = variableRecurringExpenses.reduce((acc, expense) => {
      const total = monthTransactions
        .filter(t => t.description?.toLowerCase().includes(expense.name.toLowerCase()))
        .reduce((sum, t) => sum + t.amount, 0);
      acc[expense.id] = total;
      return acc;
    }, {} as Record<number, number>);

    const totalVariableSpending = Object.values(variableSpending).reduce((a: number, b: number) => a + b, 0);

    return { fixedSpending, creditCardSpending, debitSpending, variableSpending, totalVariableSpending, totalSpent, monthTransactions };
  }, [transactions, recurringExpenses, variableRecurringExpenses, calculationSettings, selectedMonth, selectedYear]);

  const remaining      = budget - reportData.totalSpent;
  const percentageUsed = budget > 0 ? (reportData.totalSpent / budget) * 100 : 0;
  const monthName      = new Date(selectedYear, selectedMonth).toLocaleString('pt-BR', { month: 'long', year: 'numeric' });

  const handlePrevMonth = () => {
    if (selectedMonth === 0) { setSelectedMonth(11); setSelectedYear(y => y - 1); }
    else setSelectedMonth(m => m - 1);
  };
  const handleNextMonth = () => {
    if (selectedMonth === 11) { setSelectedMonth(0); setSelectedYear(y => y + 1); }
    else setSelectedMonth(m => m + 1);
  };
  const handleToday = () => { setSelectedMonth(today.getMonth()); setSelectedYear(today.getFullYear()); };

  const categoryBreakdown = [
    { name: 'Despesas Fixas',      amount: reportData.fixedSpending,       icon: RefreshCw, color: '#2563EB', show: calculationSettings.incluirGastosFixos },
    { name: 'Cartão de Crédito',   amount: reportData.creditCardSpending,   icon: CreditCard, color: '#D97706', show: calculationSettings.incluirGastosCartaoCredito },
    { name: 'Gastos em Dinheiro',  amount: reportData.debitSpending,        icon: Banknote,   color: '#16A34A', show: calculationSettings.incluirGastosPlanejados },
  ].filter(cat => cat.show && cat.amount > 0);

  const navBtnStyle: React.CSSProperties = {
    background: '#EFF6FF', color: '#2563EB', border: '1.5px solid #BFDBFE',
    borderRadius: '8px', width: '36px', height: '36px', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'all 0.15s ease', flexShrink: 0, padding: 0, minHeight: 'auto',
  };

  return (
    <div style={{ padding: 0 }}>

      {/* NAVEGAÇÃO DE MÊS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '0.75rem', marginBottom: '1.25rem', alignItems: 'center' }}>
        <button
          onClick={handlePrevMonth} style={navBtnStyle}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#DBEAFE'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#EFF6FF'; }}
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
        </button>

        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.15rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#1F2937', textTransform: 'capitalize' }}>
            {monthName}
          </h3>
          <span style={{ fontSize: '0.68rem', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 500 }}>
            Relatório
          </span>
        </div>

        <button
          onClick={handleNextMonth} style={navBtnStyle}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#DBEAFE'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#EFF6FF'; }}
        >
          <ChevronRight size={18} strokeWidth={2.5} />
        </button>
      </div>

      {/* BOTÕES DE AÇÃO */}
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
        <button
          onClick={handleToday}
          style={{
            flex: 1, minWidth: '110px', minHeight: '40px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
            background: '#F0FDF4', color: '#16A34A', border: '1.5px solid #BBF7D0',
            borderRadius: '8px', fontSize: '0.825rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#DCFCE7'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#F0FDF4'; }}
        >
          <Calendar size={15} strokeWidth={2} />
          Mês Atual
        </button>

        <button
          onClick={() => exportCurrentMonthToPDF(
            reportData.monthTransactions, recurringExpenses, budget,
            reportData.totalSpent, categoryBreakdown, selectedMonth, selectedYear
          )}
          style={{
            flex: 1, minWidth: '110px', minHeight: '40px',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
            background: '#2563EB', color: '#fff', border: 'none',
            borderRadius: '8px', fontSize: '0.825rem', fontWeight: 600, cursor: 'pointer',
            transition: 'all 0.15s ease', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.background = '#1D4ED8';
            (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.background = '#2563EB';
            (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
          }}
        >
          <Download size={15} strokeWidth={2} />
          Exportar PDF
        </button>
      </div>

      {/* CARD TOTAL */}
      <div style={{
        background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)',
        border: '1.5px solid #BFDBFE', borderRadius: '12px', padding: '1.25rem', marginBottom: '1.25rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem' }}>
          <div>
            <p style={{ margin: '0 0 0.35rem 0', fontSize: '0.72rem', color: '#6B7280', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Total Gasto
            </p>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#1F2937', lineHeight: 1 }}>
              R$ {reportData.totalSpent.toFixed(2).replace('.', ',')}
            </p>
          </div>
          {budget > 0 && (
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: '0 0 0.35rem 0', fontSize: '0.72rem', color: '#6B7280', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                {remaining >= 0 ? 'Sobrando' : 'Excedido'}
              </p>
              <p style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: remaining >= 0 ? '#16A34A' : '#DC2626', lineHeight: 1 }}>
                R$ {Math.abs(remaining).toFixed(2).replace('.', ',')}
              </p>
            </div>
          )}
        </div>

        {budget > 0 && (
          <div style={{ marginTop: '1rem' }}>
            <div style={{ height: '8px', backgroundColor: '#E5E7EB', borderRadius: '99px', overflow: 'hidden' }}>
              <div style={{
                height: '100%', borderRadius: '99px', transition: 'width 0.35s ease',
                width: `${Math.min(percentageUsed, 100)}%`,
                background: percentageUsed > 100 ? '#DC2626' : percentageUsed > 75 ? '#D97706' : '#2563EB',
              }} />
            </div>
            <p style={{ margin: '0.4rem 0 0 0', fontSize: '0.72rem', color: '#6B7280' }}>
              {percentageUsed.toFixed(1)}% do orçamento utilizado
            </p>
          </div>
        )}
      </div>

      {/* BREAKDOWN POR CATEGORIA */}
      {categoryBreakdown.length > 0 && (
        <div style={{ marginBottom: '1.25rem' }}>
          <h4 style={{ margin: '0 0 0.875rem 0', fontSize: '0.72rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            Por Categoria
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {categoryBreakdown.map(cat => {
              const percentage = reportData.totalSpent > 0 ? (cat.amount / reportData.totalSpent) * 100 : 0;
              const CatIcon = cat.icon;
              return (
                <div key={cat.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <CatIcon size={16} color={cat.color} strokeWidth={2} />
                      <span style={{ color: '#1F2937', fontSize: '0.875rem', fontWeight: 500 }}>{cat.name}</span>
                    </div>
                    <div>
                      <span style={{ color: cat.color, fontWeight: 600, fontSize: '0.875rem' }}>
                        R$ {cat.amount.toFixed(2).replace('.', ',')}
                      </span>
                      <span style={{ marginLeft: '0.375rem', color: '#9CA3AF', fontSize: '0.75rem' }}>
                        ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                  </div>
                  <div style={{ height: '6px', backgroundColor: '#F3F4F6', borderRadius: '99px', overflow: 'hidden' }}>
                    <div style={{ height: '100%', width: `${percentage}%`, backgroundColor: cat.color, borderRadius: '99px', transition: 'width 0.35s ease' }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ANÁLISE RÁPIDA */}
      <div style={{ background: '#F9FAFB', border: '1px solid #F3F4F6', borderRadius: '8px', padding: '1rem' }}>
        <h4 style={{ margin: '0 0 0.75rem 0', fontSize: '0.875rem', fontWeight: 600, color: '#1F2937', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <TrendingUp size={16} color="#2563EB" strokeWidth={2} />
          Análise Rápida
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.84rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6B7280' }}>
            <span>Transações no mês:</span>
            <span style={{ color: '#1F2937', fontWeight: 600 }}>{reportData.monthTransactions.length}</span>
          </div>
          {reportData.fixedSpending > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6B7280' }}>
              <span>Gastos fixos:</span>
              <span style={{ color: '#2563EB', fontWeight: 600 }}>R$ {reportData.fixedSpending.toFixed(2).replace('.', ',')}</span>
            </div>
          )}
          {reportData.creditCardSpending > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6B7280' }}>
              <span>Cartão de crédito:</span>
              <span style={{ color: '#D97706', fontWeight: 600 }}>R$ {reportData.creditCardSpending.toFixed(2).replace('.', ',')}</span>
            </div>
          )}
          {reportData.debitSpending > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#6B7280' }}>
              <span>Dinheiro em espécie:</span>
              <span style={{ color: '#16A34A', fontWeight: 600 }}>R$ {reportData.debitSpending.toFixed(2).replace('.', ',')}</span>
            </div>
          )}
          {reportData.monthTransactions.length > 0 && (
            <div style={{ borderTop: '1px solid #E5E7EB', paddingTop: '0.5rem', marginTop: '0.25rem', display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#6B7280' }}>Média por transação:</span>
              <span style={{ color: '#1F2937', fontWeight: 600 }}>
                R$ {(reportData.totalSpent / reportData.monthTransactions.length || 0).toFixed(2).replace('.', ',')}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* DICA */}
      <div style={{
        marginTop: '0.875rem', padding: '0.75rem',
        background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '8px',
        fontSize: '0.8rem', color: '#16A34A', fontWeight: 500,
        display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
      }}>
        <Info size={14} strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
        Clique nos dias do calendário para registrar despesas em datas específicas
      </div>
    </div>
  );
};
