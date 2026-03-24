import React, { useState } from 'react';
<<<<<<< HEAD
=======
import { BarChart2, Settings, AlertTriangle, Plus, X } from './icons';
>>>>>>> develop
import type { VariableRecurringExpense, AlertSettings } from '../data/types';

interface VariableRecurringExpensesProps {
  expenses: VariableRecurringExpense[];
  spending: Record<number, number>;
  onAddExpense: (expense: Omit<VariableRecurringExpense, 'id'>) => void;
  onDeleteExpense: (id: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlerts: Record<number, boolean>;
}

const ExpenseTrackerItem: React.FC<{
  expense: VariableRecurringExpense;
  currentSpending: number;
  isAtRisk: boolean;
}> = ({ expense, currentSpending, isAtRisk }) => {
<<<<<<< HEAD
  const percentage =
    expense.ceiling > 0 ? (currentSpending / expense.ceiling) * 100 : 0;

  const barColor =
    percentage > 100
      ? 'bg-red-500'
      : isAtRisk
      ? 'bg-amber-500'
      : 'bg-sky-500';
=======
  const percentage = expense.ceiling > 0 ? (currentSpending / expense.ceiling) * 100 : 0;
  const barColor   = percentage > 100 ? '#DC2626' : isAtRisk ? '#D97706' : '#005FAD';
>>>>>>> develop

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
<<<<<<< HEAD
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
          {isAtRisk && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-amber-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M8.257 3.099c.636-1.21 2.852-1.21 3.488 0l6.237 11.822c.607 1.15-.29 2.579-1.744 2.579H3.764c-1.454 0-2.35-1.428-1.744-2.579L8.257 3.099z"
                clipRule="evenodd"
              />
            </svg>
          )}
          {expense.name}
        </span>

        <span className="text-xs text-slate-500 dark:text-slate-400">
          {currentSpending.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}{' '}
          /{' '}
          {expense.ceiling.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
          })}
        </span>
      </div>

      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
        <div
          className={`h-2.5 rounded-full transition-all ${barColor}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
=======
        <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#1F2937', display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          {isAtRisk && <AlertTriangle size={14} color="#D97706" strokeWidth={2} style={{ flexShrink: 0 }} />}
          {expense.name}
        </span>
        <span style={{ fontSize: '0.75rem', color: '#9CA3AF' }}>
          {currentSpending.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          {' / '}
          {expense.ceiling.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
        </span>
      </div>

      <div className="w-full rounded-full" style={{ background: '#F3F4F6', height: '8px' }}>
        <div
          className="rounded-full transition-all"
          style={{ height: '8px', width: `${Math.min(percentage, 100)}%`, backgroundColor: barColor }}
>>>>>>> develop
        />
      </div>
    </div>
  );
};

<<<<<<< HEAD
export const VariableRecurringExpenses: React.FC<
  VariableRecurringExpensesProps
> = ({
  expenses,
  spending,
  onAddExpense,
  onDeleteExpense,
  alertSettings,
  onSetAlertSettings,
  activeAlerts
}) => {
  const [name, setName] = useState('');
  const [ceiling, setCeiling] = useState('');
  const [expanded, setExpanded] = useState(false);
=======
export const VariableRecurringExpenses: React.FC<VariableRecurringExpensesProps> = ({
  expenses, spending, onAddExpense, onDeleteExpense,
  alertSettings, onSetAlertSettings, activeAlerts,
}) => {
  const [name, setCeiling_name]   = useState('');
  const [ceiling, setCeiling]     = useState('');
  const [expanded, setExpanded]   = useState(false);
>>>>>>> develop
  const [showSettings, setShowSettings] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericCeiling = parseFloat(ceiling.replace(',', '.'));
    if (!name || !numericCeiling || numericCeiling <= 0) return;
<<<<<<< HEAD

    onAddExpense({ name, ceiling: numericCeiling });
    setName('');
=======
    onAddExpense({ name, ceiling: numericCeiling });
    setCeiling_name('');
>>>>>>> develop
    setCeiling('');
  };

  return (
<<<<<<< HEAD
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Gastos Planejados</h3>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSettings(!showSettings)}
            aria-label="Configurar alertas"
            className="text-slate-400 hover:text-sky-500"
          >
          </button>

          <button
            onClick={() => setExpanded(!expanded)}
            className="text-sm font-semibold text-sky-600"
=======
    <div className="bg-white p-5 rounded-xl space-y-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <BarChart2 size={18} color="#1F2937" strokeWidth={2} />
          <h3 className="text-base font-semibold" style={{ color: '#1F2937', margin: 0 }}>
            Gastos Planejados
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSettings(!showSettings)}
            aria-label="Configurar alertas"
            style={{
              background: showSettings ? '#EFF6FF' : 'transparent',
              border: showSettings ? '1px solid #BFDBFE' : 'none',
              borderRadius: '6px', padding: '4px', minHeight: 'auto',
              color: showSettings ? '#005FAD' : '#9CA3AF',
              cursor: 'pointer', transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { if (!showSettings) (e.currentTarget as HTMLElement).style.color = '#005FAD'; }}
            onMouseLeave={e => { if (!showSettings) (e.currentTarget as HTMLElement).style.color = '#9CA3AF'; }}
          >
            <Settings size={16} strokeWidth={2} />
          </button>
          <button
            onClick={() => setExpanded(!expanded)}
            style={{
              background: expanded ? '#EFF6FF' : 'transparent',
              border: expanded ? '1px solid #BFDBFE' : 'none',
              borderRadius: '6px', padding: '4px 10px', minHeight: 'auto',
              color: '#005FAD', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.15s ease',
            }}
>>>>>>> develop
          >
            {expanded ? 'Fechar' : 'Gerenciar'}
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {/* Lista */}
      <div className="space-y-4">
=======
      {/* BARRAS DE PROGRESSO */}
      <div className="space-y-3">
>>>>>>> develop
        {expenses.map(exp => (
          <ExpenseTrackerItem
            key={exp.id}
            expense={exp}
            currentSpending={spending[exp.id] || 0}
            isAtRisk={!!activeAlerts[exp.id]}
          />
        ))}
<<<<<<< HEAD

        {expenses.length === 0 && (
          <p className="text-center text-sm text-slate-500">
=======
        {expenses.length === 0 && (
          <p className="text-center text-sm" style={{ color: '#9CA3AF', padding: '0.5rem 0' }}>
>>>>>>> develop
            Defina limites para gastos recorrentes.
          </p>
        )}
      </div>

<<<<<<< HEAD
      {/* Alertas */}
      {showSettings && (
        <div className="border-t pt-4 space-y-3">
          <label className="flex flex-col gap-2 text-sm">
            <span className="font-medium">
              Alertar quando faltar menos que:
            </span>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={alertSettings.plannedRiskEnabled}
                onChange={e =>
                  onSetAlertSettings({
                    ...alertSettings,
                    plannedRiskEnabled: e.target.checked
                  })
                }
              />

              <input
                type="text"
                inputMode="decimal"
                defaultValue={alertSettings.plannedRiskThreshold}
                onBlur={e =>
                  onSetAlertSettings({
                    ...alertSettings,
                    plannedRiskThreshold:
                      parseFloat(e.target.value) || 0
                  })
                }
                className="w-24 px-2 py-1 rounded-md bg-slate-100 dark:bg-slate-700"
              />

              <span>R$</span>
=======
      {/* CONFIGURAÇÃO DE ALERTAS */}
      {showSettings && (
        <div className="pt-4 space-y-3" style={{ borderTop: '1px solid #F3F4F6' }}>
          <h4 style={{ margin: 0, fontSize: '0.72rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Alertas
          </h4>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.825rem', color: '#374151' }}>
            <span style={{ fontWeight: 500 }}>Alertar quando faltar menos que:</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input
                type="checkbox"
                checked={alertSettings.plannedRiskEnabled}
                onChange={e => onSetAlertSettings({ ...alertSettings, plannedRiskEnabled: e.target.checked })}
                style={{ width: '16px', height: '16px', minWidth: '16px', minHeight: '16px', padding: 0 }}
              />
              <input
                type="text" inputMode="decimal"
                defaultValue={alertSettings.plannedRiskThreshold}
                onBlur={e => onSetAlertSettings({ ...alertSettings, plannedRiskThreshold: parseFloat((e.target as HTMLInputElement).value) || 0 })}
                style={{ width: '6rem', background: '#F9FAFB', minHeight: '40px' }}
              />
              <span style={{ color: '#6B7280' }}>R$</span>
>>>>>>> develop
            </div>
          </label>
        </div>
      )}

<<<<<<< HEAD
      {/* Gerenciamento */}
      {expanded && (
        <div className="border-t pt-6 space-y-4">
=======
      {/* GERENCIAMENTO — lista + form */}
      {expanded && (
        <div className="pt-4 space-y-4" style={{ borderTop: '1px solid #F3F4F6' }}>
>>>>>>> develop
          <ul className="space-y-2">
            {expenses.map(exp => (
              <li
                key={exp.id}
<<<<<<< HEAD
                className="flex justify-between items-center p-3 rounded-lg bg-slate-100 dark:bg-slate-700"
              >
                <span className="text-sm">
                  {exp.name} •{' '}
                  {exp.ceiling.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL'
                  })}
                </span>

                <button
                  onClick={() => onDeleteExpense(exp.id)}
                  className="text-red-500 font-semibold"
                >
                  Remover
=======
                className="flex justify-between items-center p-3 rounded-lg"
                style={{ background: '#F9FAFB', border: '1px solid #F3F4F6' }}
              >
                <span style={{ fontSize: '0.875rem', color: '#374151' }}>
                  {exp.name} • {exp.ceiling.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </span>
                <button
                  onClick={() => onDeleteExpense(exp.id)}
                  style={{ background: 'transparent', border: 'none', padding: '4px', minHeight: 'auto', color: '#D1D5DB', cursor: 'pointer', borderRadius: '4px', display: 'flex', alignItems: 'center' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#DC2626'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#D1D5DB'; }}
                  aria-label={`Remover ${exp.name}`}
                >
                  <X size={15} strokeWidth={2.5} />
>>>>>>> develop
                </button>
              </li>
            ))}
          </ul>

<<<<<<< HEAD
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Nome do gasto"
              className="w-full px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-700"
            />

            <input
              value={ceiling}
              onChange={e => setCeiling(e.target.value)}
              inputMode="decimal"
              placeholder="Teto mensal (R$)"
              className="w-full px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-700"
            />

            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-sky-600 text-white font-semibold"
            >
=======
          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              value={name} onChange={e => setCeiling_name(e.target.value)}
              placeholder="Nome do gasto"
              style={{ background: '#F9FAFB' }}
            />
            <input
              value={ceiling} onChange={e => setCeiling(e.target.value)}
              inputMode="decimal"
              placeholder="Teto mensal (R$)"
              style={{ background: '#F9FAFB' }}
            />
            <button
              type="submit"
              className="w-full rounded-lg font-semibold"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
                background: '#005FAD', color: '#fff', border: 'none',
                padding: '0.65rem 1rem',
                boxShadow: '0 2px 8px rgba(37,99,235,0.2)',
              }}
            >
              <Plus size={16} strokeWidth={2.5} />
>>>>>>> develop
              Adicionar gasto planejado
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
