import React, { useState } from 'react';
import { RefreshCw, Plus, X } from './icons';
import type { RecurringExpense } from '../data/types';

interface RecurringExpensesProps {
  expenses: RecurringExpense[];
  onAddExpense: (expense: Omit<RecurringExpense, 'id'>) => void;
  onDeleteExpense: (id: number) => void;
}

export const RecurringExpenses: React.FC<RecurringExpensesProps> = ({ expenses, onAddExpense, onDeleteExpense }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount]           = useState('');
  const [isExpanded, setIsExpanded]   = useState(false);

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
            color: '#2563EB', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer', transition: 'all 0.15s ease',
          }}
        >
          {isExpanded ? 'Ocultar' : 'Gerenciar'}
        </button>
      </div>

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
                  </button>
                </div>
              </li>
            ))}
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
                background: '#2563EB', color: '#fff', border: 'none',
                padding: '0.65rem 1rem',
                boxShadow: '0 2px 8px rgba(37,99,235,0.2)',
              }}
            >
              <Plus size={16} strokeWidth={2.5} />
              Adicionar Gasto Fixo
            </button>
          </form>
        </div>
      )}

      {/* TOTAL */}
      <div className="flex justify-between font-bold pt-3" style={{ borderTop: '1px solid #F3F4F6', color: '#1F2937' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <RefreshCw size={14} color="#9CA3AF" strokeWidth={2} />
          <span>Total Fixo:</span>
        </div>
        <span>{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
      </div>
    </div>
  );
};
