import React, { useState } from 'react';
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
  const percentage =
    expense.ceiling > 0 ? (currentSpending / expense.ceiling) * 100 : 0;

  const barColor =
    percentage > 100
      ? 'bg-red-500'
      : isAtRisk
      ? 'bg-amber-500'
      : 'bg-sky-500';

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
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
        />
      </div>
    </div>
  );
};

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
  const [showSettings, setShowSettings] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericCeiling = parseFloat(ceiling.replace(',', '.'));
    if (!name || !numericCeiling || numericCeiling <= 0) return;

    onAddExpense({ name, ceiling: numericCeiling });
    setName('');
    setCeiling('');
  };

  return (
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
          >
            {expanded ? 'Fechar' : 'Gerenciar'}
          </button>
        </div>
      </div>

      {/* Lista */}
      <div className="space-y-4">
        {expenses.map(exp => (
          <ExpenseTrackerItem
            key={exp.id}
            expense={exp}
            currentSpending={spending[exp.id] || 0}
            isAtRisk={!!activeAlerts[exp.id]}
          />
        ))}

        {expenses.length === 0 && (
          <p className="text-center text-sm text-slate-500">
            Defina limites para gastos recorrentes.
          </p>
        )}
      </div>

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
            </div>
          </label>
        </div>
      )}

      {/* Gerenciamento */}
      {expanded && (
        <div className="border-t pt-6 space-y-4">
          <ul className="space-y-2">
            {expenses.map(exp => (
              <li
                key={exp.id}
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
                </button>
              </li>
            ))}
          </ul>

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
              Adicionar gasto planejado
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
