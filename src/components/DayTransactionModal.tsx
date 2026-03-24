import React, { useRef, useState, useEffect } from 'react';
import { X, CreditCard, Banknote, Plus, Trash2 } from './icons';
import type { Transaction } from '../data/types';

interface DayTransactionModalProps {
  isOpen: boolean;
  day: number | null;
  month: number | null;
  year: number | null;
  transactions: Transaction[];
  onClose: () => void;
  onAddTransaction: (data: {
    amount: number;
    description?: string;
    isCreditCard: boolean;
    date: string;
  }) => void;
  onDeleteTransaction?: (id: number) => void;
}

export const DayTransactionModal: React.FC<DayTransactionModalProps> = ({
  isOpen, day, month, year, transactions, onClose, onAddTransaction, onDeleteTransaction,
}) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [isCreditCard, setIsCreditCard] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const amountInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => { setAmount(''); setDescription(''); setIsCreditCard(false); setShowForm(false); };
  const handleClose = () => { onClose(); resetForm(); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!day || month === null || !year) return;
    const numericAmount = parseFloat(amount.replace(',', '.'));
    if (isNaN(numericAmount) || numericAmount <= 0) return;
    onAddTransaction({
      amount: numericAmount,
      description: description.trim() || undefined,
      isCreditCard,
      date: new Date(year, month, day, 12, 0, 0).toISOString(),
    });
    resetForm();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  useEffect(() => {
    if (showForm) setTimeout(() => amountInputRef.current?.focus(), 100);
  }, [showForm]);

  // Reset showForm when modal opens with a new day
  useEffect(() => {
    if (isOpen) setShowForm(false);
  }, [isOpen, day]);

  if (!isOpen || day === null || month === null || !year) return null;

  const dateDisplay = new Date(year, month, day).toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  // Filter transactions for the selected day
  const dayTransactions = transactions.filter(t => {
    const d = new Date(t.date);
    return d.getFullYear() === year && d.getMonth() === month && d.getDate() === day;
  });

  const dayTotal = dayTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div
      className="fixed inset-0 flex items-end sm:items-center justify-center z-50"
      style={{ background: 'rgba(23, 27, 30, 0.30)', backdropFilter: 'blur(4px)' }}
      onClick={handleClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '480px',
          background: '#FFFFFF',
          borderRadius: '20px 20px 0 0',
          boxShadow: '0 -4px 32px rgba(0,0,0,0.12)',
          display: 'flex', flexDirection: 'column',
          border: '1px solid #C3C7CF', borderBottom: 'none',
          maxHeight: '85vh', overflow: 'hidden',
        }}
      >
        {/* HEADER */}
        <div style={{ padding: '1.25rem 1.25rem 0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid #DDE3EA' }}>
          <div>
            <h2 style={{ margin: '0 0 0.15rem 0', fontSize: '1.05rem', fontWeight: 700, color: '#171B1E', textTransform: 'capitalize' }}>
              {dateDisplay}
            </h2>
            {dayTransactions.length > 0 && (
              <p style={{ margin: 0, fontSize: '0.78rem', color: '#42474B' }}>
                {dayTransactions.length} {dayTransactions.length === 1 ? 'gasto' : 'gastos'} · {dayTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            style={{
              background: '#ECEFF7', border: 'none', borderRadius: '8px',
              width: '32px', height: '32px', padding: 0, minHeight: 'auto',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#42474B', transition: 'all 0.15s ease', flexShrink: 0,
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#C3C7CF'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#ECEFF7'; }}
            aria-label="Fechar"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* SCROLLABLE BODY */}
        <div style={{ overflowY: 'auto', flex: 1, padding: '0.75rem 1.25rem 1.25rem' }}>

          {/* LISTA DE GASTOS DO DIA */}
          {dayTransactions.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#6E7681', fontSize: '0.85rem', margin: '1rem 0 0.5rem' }}>
              Nenhum gasto registrado neste dia.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.75rem' }}>
              {dayTransactions.map(t => (
                <div
                  key={t.id}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.625rem',
                    padding: '0.6rem 0.75rem',
                    background: '#F7F9FF',
                    border: '1px solid #DDE3EA',
                    borderRadius: '10px',
                  }}
                >
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
                    background: t.isCreditCard ? '#D3E4FF' : '#DAFAEE',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {t.isCreditCard
                      ? <CreditCard size={16} color="#005FAD" strokeWidth={2} />
                      : <Banknote size={16} color="#006C4C" strokeWidth={2} />
                    }
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 600, color: '#171B1E', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {t.description || (t.isCreditCard ? 'Cartão de crédito' : 'Dinheiro / débito')}
                    </p>
                    <p style={{ margin: 0, fontSize: '0.72rem', color: '#6E7681' }}>
                      {t.isCreditCard ? 'Crédito' : 'Débito/Dinheiro'}
                    </p>
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#171B1E', flexShrink: 0 }}>
                    {t.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                  </span>
                  {onDeleteTransaction && (
                    <button
                      type="button"
                      onClick={() => onDeleteTransaction(t.id)}
                      style={{
                        background: 'transparent', border: 'none', padding: '4px',
                        minHeight: 'auto', color: '#6E7681', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', borderRadius: '6px',
                        transition: 'color 0.15s ease',
                      }}
                      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#BA1A1A'; }}
                      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#6E7681'; }}
                      aria-label="Remover"
                    >
                      <Trash2 size={15} strokeWidth={2} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* FORMULÁRIO DE ADIÇÃO */}
          {!showForm ? (
            <button
              type="button"
              onClick={() => setShowForm(true)}
              style={{
                width: '100%', minHeight: '44px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                background: '#005FAD', color: '#FFFFFF',
                border: 'none', borderRadius: '12px',
                fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,95,173,0.25)',
                transition: 'background 0.15s ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#004D8F'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#005FAD'; }}
            >
              <Plus size={18} strokeWidth={2.5} />
              Adicionar gasto neste dia
            </button>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem', borderTop: dayTransactions.length > 0 ? '1px solid #DDE3EA' : 'none', paddingTop: dayTransactions.length > 0 ? '0.875rem' : 0 }}>
              <p style={{ margin: 0, fontSize: '0.72rem', fontWeight: 600, color: '#42474B', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Novo gasto
              </p>

              {/* VALOR */}
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#6E7681', fontWeight: 600, fontSize: '0.95rem', pointerEvents: 'none' }}>
                  R$
                </span>
                <input
                  ref={amountInputRef}
                  type="text" inputMode="decimal"
                  value={amount} onChange={e => setAmount(e.target.value)}
                  placeholder="0,00"
                  style={{ paddingLeft: '2.75rem', fontSize: '1.1rem', fontWeight: 600 }}
                  required
                />
              </div>

              {/* DESCRIÇÃO */}
              <input
                type="text" value={description} onChange={e => setDescription(e.target.value)}
                placeholder="Descrição (opcional)"
                style={{ fontSize: '0.9rem' }}
              />

              {/* TIPO */}
              <button
                type="button"
                onClick={() => setIsCreditCard(c => !c)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.65rem 0.875rem',
                  background: isCreditCard ? '#EFF6FF' : '#F9FAFB',
                  border: `1.5px solid ${isCreditCard ? '#A8CAF5' : '#C3C7CF'}`,
                  borderRadius: '10px', cursor: 'pointer', transition: 'all 0.15s ease',
                  textAlign: 'left', minHeight: 'auto',
                }}
              >
                {isCreditCard
                  ? <CreditCard size={18} color="#005FAD" strokeWidth={2} />
                  : <Banknote size={18} color="#6E7681" strokeWidth={2} />
                }
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: isCreditCard ? '#005FAD' : '#171B1E' }}>
                  {isCreditCard ? 'Cartão de crédito' : 'Dinheiro / débito'}
                </span>
              </button>

              {/* BOTÕES */}
              <div style={{ display: 'flex', gap: '0.625rem' }}>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={{
                    flex: 1, minHeight: '44px',
                    background: '#ECEFF7', color: '#42474B',
                    border: '1.5px solid #C3C7CF', borderRadius: '10px',
                    fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer',
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  style={{
                    flex: 2, minHeight: '44px',
                    background: '#005FAD', color: '#fff',
                    border: 'none', borderRadius: '10px',
                    fontSize: '0.875rem', fontWeight: 700, cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,95,173,0.25)',
                  }}
                >
                  Salvar gasto
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
