
import React, { useState } from 'react';
import type { RecurringExpense } from '../data/types';

interface RecurringExpensesProps {
  expenses: RecurringExpense[];
  onAddExpense: (expense: Omit<RecurringExpense, 'id'>) => void;
  onDeleteExpense: (id: number) => void;
}

export const RecurringExpenses: React.FC<RecurringExpensesProps> = ({ expenses, onAddExpense, onDeleteExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount.replace(',', '.'));
    if (!description || !numericAmount || numericAmount <= 0) return;
    onAddExpense({ description, amount: numericAmount });
    setDescription('');
    setAmount('');
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Gastos Fixos Mensais</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline focus:outline-none"
          aria-expanded={isExpanded}
        >
          {isExpanded ? 'Ocultar' : 'Gerenciar'}
        </button>
      </div>

      {isExpanded && (
        <div className="mb-4 transition-all duration-300 ease-in-out">
          <ul className="space-y-2 mb-4">
            {expenses.map(exp => (
              <li key={exp.id} className="flex justify-between items-center p-2 bg-slate-50 dark:bg-slate-700/50 rounded-md group">
                <span>{exp.description}</span>
                <div className="flex items-center gap-2">
                  <span className="font-medium">{exp.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
                  <button onClick={() => onDeleteExpense(exp.id)} className="text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity" aria-label={`Remover ${exp.description}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              </li>
            ))}
            {expenses.length === 0 && <p className="text-slate-500 dark:text-slate-400 text-center text-sm py-2">Nenhum gasto fixo configurado.</p>}
          </ul>

          <form onSubmit={handleSubmit} className="mt-4 space-y-2">
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Aluguel"
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <input
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Valor (R$)"
              className="w-full px-3 py-2 bg-slate-100 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
            <button type="submit" className="w-full px-4 py-2 bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold rounded-md hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors">
              Adicionar Gasto Fixo
            </button>
          </form>
        </div>
      )}

      <div className="border-t border-slate-200 dark:border-slate-700 pt-3 flex justify-between font-bold">
        <span>Total Fixo:</span>
        <span>{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
      </div>
    </div>
  );
};
