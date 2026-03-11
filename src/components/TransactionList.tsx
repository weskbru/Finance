import React, { useState } from 'react';
import { Pencil, Trash2, CreditCard, Banknote, Check, X } from './icons';
import type { Transaction } from '../data/types';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: number) => void;
  onUpdateTransaction: (transaction: Transaction) => void;
}

const formatDateGroup = (dateStr: string): string => {
  const today     = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const d = new Date(dateStr);

  if (d.toDateString() === today.toDateString())     return 'Hoje';
  if (d.toDateString() === yesterday.toDateString()) return 'Ontem';
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'short' });
};

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions, onDeleteTransaction, onUpdateTransaction,
}) => {
  const [editingId, setEditingId]               = useState<number | null>(null);
  const [editedDescription, setEditedDescription] = useState('');
  const [editedAmount, setEditedAmount]           = useState('');
  const [editedIsCreditCard, setEditedIsCreditCard] = useState(false);

  const handleEdit = (t: Transaction) => {
    setEditingId(t.id);
    setEditedDescription(t.description);
    setEditedAmount(String(t.amount));
    setEditedIsCreditCard(t.isCreditCard);
  };

  const handleCancel = () => setEditingId(null);

  const handleSave = (transaction: Transaction) => {
    const numericAmount = parseFloat(editedAmount.replace(',', '.'));
    if (!editedDescription || !numericAmount || numericAmount <= 0) return;
    onUpdateTransaction({ ...transaction, description: editedDescription, amount: numericAmount, isCreditCard: editedIsCreditCard });
    setEditingId(null);
  };

  const handleDelete = (id: number, description: string) => {
    if (window.confirm(`Deseja apagar "${description}"?`)) onDeleteTransaction(id);
  };

  const groupedTransactions = transactions.reduce((acc, t) => {
    const key = new Date(t.date).toDateString();
    acc[key] = acc[key] || [];
    acc[key].push(t);
    return acc;
  }, {} as Record<string, Transaction[]>);

  const sortedGroups = Object.keys(groupedTransactions).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  /* Section title */
  const sectionHeader = (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
      <Banknote size={20} color="#1F2937" strokeWidth={2} />
      <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#1F2937' }}>
        Lançamentos Recentes
      </h3>
    </div>
  );

  if (transactions.length === 0) {
    return (
      <div>
        {sectionHeader}
        <p className="text-sm text-center py-8" style={{ color: '#9CA3AF' }}>
          Nenhum lançamento este mês
        </p>
      </div>
    );
  }

  return (
    <div>
      {sectionHeader}
      <div className="flex flex-col gap-4" style={{ maxHeight: '65vh', overflowY: 'auto' }}>
        {sortedGroups.map(dateKey => (
          <div key={dateKey}>
            {/* DATE GROUP LABEL */}
            <h4 style={{
              margin: '0 0 0.5rem 0',
              fontSize: '0.7rem',
              fontWeight: 600,
              color: '#9CA3AF',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
            }}>
              {formatDateGroup(dateKey)}
            </h4>

            <ul className="flex flex-col gap-1.5">
              {groupedTransactions[dateKey].map(t => (
                <li
                  key={t.id}
                  className="rounded-xl px-3.5 py-3"
                  style={{ background: '#F9FAFB', border: '1px solid #F3F4F6' }}
                >
                  {editingId === t.id ? (
                    /* ── EDIT MODE ── */
                    <div className="flex flex-col gap-2">
                      <input
                        type="text"
                        value={editedDescription}
                        onChange={e => setEditedDescription(e.target.value)}
                        placeholder="Descrição"
                        style={{ minHeight: '40px', padding: '0.45rem 0.75rem', fontSize: '0.875rem' }}
                      />
                      <div className="flex gap-2 items-center">
                        <input
                          type="text" inputMode="decimal"
                          value={editedAmount}
                          onChange={e => setEditedAmount(e.target.value)}
                          placeholder="Valor"
                          style={{ flex: 1, minHeight: '40px', padding: '0.45rem 0.75rem', fontSize: '0.875rem' }}
                        />
                        <label style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.8rem', color: '#374151', whiteSpace: 'nowrap', cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={editedIsCreditCard}
                            onChange={e => setEditedIsCreditCard(e.target.checked)}
                            style={{ width: '16px', height: '16px', minWidth: '16px', minHeight: '16px', padding: 0 }}
                          />
                          Cartão
                        </label>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={handleCancel}
                          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', background: '#F3F4F6', color: '#6B7280', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '0.825rem', minHeight: '38px' }}
                        >
                          <X size={14} strokeWidth={2.5} /> Cancelar
                        </button>
                        <button
                          onClick={() => handleSave(t)}
                          style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', background: '#2563EB', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.825rem', fontWeight: 600, minHeight: '38px' }}
                        >
                          <Check size={14} strokeWidth={2.5} /> Salvar
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* ── VIEW MODE ── */
                    <div className="flex items-center justify-between">
                      {/* LEFT: icon + info */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', minWidth: 0 }}>
                        <div style={{
                          width: '34px', height: '34px', borderRadius: '8px', flexShrink: 0,
                          background: t.isCreditCard ? '#EFF6FF' : '#F0FDF4',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          {t.isCreditCard
                            ? <CreditCard size={16} color="#2563EB" strokeWidth={2} />
                            : <Banknote   size={16} color="#16A34A" strokeWidth={2} />
                          }
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <span className="text-sm font-medium leading-tight truncate" style={{ color: '#1F2937', display: 'block' }}>
                            {t.description}
                          </span>
                          <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>
                            {t.isCreditCard ? 'Cartão' : 'Débito'}
                          </span>
                        </div>
                      </div>

                      {/* RIGHT: amount + actions */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                        <span className="text-sm font-semibold whitespace-nowrap" style={{ color: '#DC2626' }}>
                          − {t.amount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                        </span>
                        <button
                          onClick={() => handleEdit(t)}
                          aria-label="Editar"
                          style={{ background: 'transparent', border: 'none', padding: '4px', minHeight: 'auto', color: '#D1D5DB', cursor: 'pointer', transition: 'color 0.15s ease', borderRadius: '6px' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#2563EB'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#D1D5DB'; }}
                        >
                          <Pencil size={15} strokeWidth={2} />
                        </button>
                        <button
                          onClick={() => handleDelete(t.id, t.description)}
                          aria-label="Excluir"
                          style={{ background: 'transparent', border: 'none', padding: '4px', minHeight: 'auto', color: '#D1D5DB', cursor: 'pointer', transition: 'color 0.15s ease', borderRadius: '6px' }}
                          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#DC2626'; }}
                          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#D1D5DB'; }}
                        >
                          <Trash2 size={15} strokeWidth={2} />
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};
