<<<<<<< HEAD

import React, { useState } from 'react';
=======
import React, { useState } from 'react';
import { RefreshCw, Plus, X } from './icons';
>>>>>>> develop
import type { RecurringExpense } from '../data/types';

interface RecurringExpensesProps {
  expenses: RecurringExpense[];
  onAddExpense: (expense: Omit<RecurringExpense, 'id'>) => void;
  onDeleteExpense: (id: number) => void;
}

export const RecurringExpenses: React.FC<RecurringExpensesProps> = ({ expenses, onAddExpense, onDeleteExpense }) => {
  const [description, setDescription] = useState('');
<<<<<<< HEAD
  const [amount, setAmount] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
=======
  const [amount, setAmount]           = useState('');
  const [isExpanded, setIsExpanded]   = useState(false);
>>>>>>> develop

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
<<<<<<< HEAD
    <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Gastos Fixos Mensais</h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-sm font-semibold text-sky-600 dark:text-sky-400 hover:underline focus:outline-none"
          aria-expanded={isExpanded}
=======
    <div className="bg-white p-5 rounded-xl" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-4">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <RefreshCw size={18} color="#1F2937" strokeWidth={2} />
          <h3 className="text-base font-semibold" style={{ color: '#1F2937', margin: 0 }}>
            Gastos Fixos Mensais
          </h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
          style={{
            background: isExpanded ? '#EFF6FF' : 'transparent',
            border: isExpanded ? '1px solid #BFDBFE' : 'none',
            borderRadius: '6px', padding: '4px 10px', minHeight: 'auto',
            color: '#005FAD', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.15s ease',
          }}
>>>>>>> develop
        >
          {isExpanded ? 'Ocultar' : 'Gerenciar'}
        </button>
      </div>

<<<<<<< HEAD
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
=======
      {/* LISTA EXPANDIDA */}
      {isExpanded && (
        <div className="mb-4">
          <ul className="space-y-2 mb-4">
            {expenses.map(exp => (
              <li
                key={exp.id}
                className="flex justify-between items-center p-2.5 rounded-lg group"
                style={{ background: '#F9FAFB', border: '1px solid #F3F4F6' }}
              >
                <span style={{ color: '#374151', fontSize: '0.875rem' }}>{exp.description}</span>
                <div className="flex items-center gap-2">
                  <span style={{ fontWeight: 600, fontSize: '0.875rem', color: '#1F2937' }}>
                    {exp.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                  <button
                    onClick={() => onDeleteExpense(exp.id)}
                    aria-label={`Remover ${exp.description}`}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{ background: 'transparent', border: 'none', padding: '2px', minHeight: 'auto', color: '#D1D5DB', cursor: 'pointer', borderRadius: '4px' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#DC2626'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#D1D5DB'; }}
                  >
                    <X size={15} strokeWidth={2.5} />
>>>>>>> develop
                  </button>
                </div>
              </li>
            ))}
<<<<<<< HEAD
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
=======
            {expenses.length === 0 && (
              <p className="text-sm text-center py-2" style={{ color: '#9CA3AF' }}>
                Nenhum gasto fixo configurado.
              </p>
            )}
          </ul>

          {/* FORMULÁRIO */}
          <form onSubmit={handleSubmit} className="space-y-2">
            <input
              type="text" value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Ex: Aluguel, Netflix…"
              style={{ background: '#F9FAFB' }}
            />
            <input
              type="text" inputMode="decimal"
              value={amount} onChange={e => setAmount(e.target.value)}
              placeholder="Valor (R$)"
              style={{ background: '#F9FAFB' }}
            />
            <button
              type="submit"
              className="w-full font-semibold rounded-lg"
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem',
                background: '#005FAD', color: '#fff', border: 'none',
                padding: '0.65rem 1rem',
                boxShadow: '0 2px 8px rgba(37,99,235,0.2)',
              }}
            >
              <Plus size={16} strokeWidth={2.5} />
>>>>>>> develop
              Adicionar Gasto Fixo
            </button>
          </form>
        </div>
      )}

<<<<<<< HEAD
      <div className="border-t border-slate-200 dark:border-slate-700 pt-3 flex justify-between font-bold">
        <span>Total Fixo:</span>
=======
      {/* TOTAL */}
      <div className="flex justify-between font-bold pt-3" style={{ borderTop: '1px solid #F3F4F6', color: '#1F2937' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <RefreshCw size={14} color="#9CA3AF" strokeWidth={2} />
          <span>Total Fixo:</span>
        </div>
>>>>>>> develop
        <span>{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
      </div>
    </div>
  );
};
