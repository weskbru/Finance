import React, { useState } from 'react';
<<<<<<< HEAD
=======
import { Pencil, Trash2, CreditCard, Banknote, Check, X } from './icons';
>>>>>>> develop
import type { Transaction } from '../data/types';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: number) => void;
  onUpdateTransaction: (transaction: Transaction) => void;
}

const formatDateGroup = (dateStr: string): string => {
<<<<<<< HEAD
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const transactionDate = new Date(dateStr);

  if (transactionDate.toDateString() === today.toDateString()) {
    return 'Hoje';
  }
  if (transactionDate.toDateString() === yesterday.toDateString()) {
    return 'Ontem';
  }

  return transactionDate.toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: '2-digit',
    month: 'short'
  });
};

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions,
  onDeleteTransaction,
  onUpdateTransaction
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editedDescription, setEditedDescription] = useState('');
  const [editedAmount, setEditedAmount] = useState('');
  const [editedIsCreditCard, setEditedIsCreditCard] = useState(false);
=======
  const today     = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const d = new Date(dateStr);

  if (d.toDateString() === today.toDateString())     return 'Hoje';
  if (d.toDateString() === yesterday.toDateString()) return 'Ontem';
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'short' });
};

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const TransactionList: React.FC<TransactionListProps> = ({
  transactions, onDeleteTransaction, onUpdateTransaction,
}) => {
  const [editingId, setEditingId]                   = useState<number | null>(null);
  const [editedDescription, setEditedDescription]   = useState('');
  const [editedAmount, setEditedAmount]             = useState('');
  const [editedIsCreditCard, setEditedIsCreditCard] = useState(false);
  const [pendingDelete, setPendingDelete]           = useState<{ id: number; description: string } | null>(null);
>>>>>>> develop

  const handleEdit = (t: Transaction) => {
    setEditingId(t.id);
    setEditedDescription(t.description);
    setEditedAmount(String(t.amount));
    setEditedIsCreditCard(t.isCreditCard);
  };

<<<<<<< HEAD
  const handleCancel = () => {
    setEditingId(null);
  };
=======
  const handleCancel = () => setEditingId(null);
>>>>>>> develop

  const handleSave = (transaction: Transaction) => {
    const numericAmount = parseFloat(editedAmount.replace(',', '.'));
    if (!editedDescription || !numericAmount || numericAmount <= 0) return;
<<<<<<< HEAD

    onUpdateTransaction({
      ...transaction,
      description: editedDescription,
      amount: numericAmount,
      isCreditCard: editedIsCreditCard
    });

    setEditingId(null);
  };

  const handleDelete = (id: number, description: string) => {
    if (window.confirm(`Deseja apagar "${description}"?`)) {
      onDeleteTransaction(id);
    }
=======
    onUpdateTransaction({ ...transaction, description: editedDescription, amount: numericAmount, isCreditCard: editedIsCreditCard });
    setEditingId(null);
  };

  const confirmDelete = () => {
    if (pendingDelete) onDeleteTransaction(pendingDelete.id);
    setPendingDelete(null);
>>>>>>> develop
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

<<<<<<< HEAD
  return (
    <section className="card-panel">
      <h3 className="text-base font-semibold mb-3">
        Lançamentos Recentes
      </h3>

      {transactions.length === 0 ? (
        <p className="text-sm text-slate-400 text-center py-6">
          Nenhum lançamento este mês
        </p>
      ) : (
        <div className="flex flex-col gap-4 max-h-[65vh] overflow-y-auto">
          {sortedGroups.map(dateKey => (
            <div key={dateKey}>
              <h4 className="text-xs uppercase tracking-wide text-slate-400 mb-2">
                {formatDateGroup(dateKey)}
              </h4>

              <ul className="flex flex-col gap-2">
                {groupedTransactions[dateKey].map(t => (
                  <li
                    key={t.id}
                    className="bg-slate-800 rounded-xl px-4 py-3 flex items-center justify-between"
                  >
                    {/* INFO */}
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-medium text-white leading-tight">
                        {t.description}
                      </span>
                      <span className="text-xs text-slate-400">
                        {t.isCreditCard ? 'Cartão' : 'Débito'}
                      </span>
                    </div>

                    {/* AÇÕES */}
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-red-400 whitespace-nowrap">
                        -{' '}
                        {t.amount.toLocaleString('pt-BR', {
                          style: 'currency',
                          currency: 'BRL'
                        })}
                      </span>

                      <button
                        onClick={() => handleEdit(t)}
                        className="text-slate-400 hover:text-white text-sm"
                        aria-label="Editar"
                      >
                        ✎
                      </button>
                    </div>
=======
  const sectionHeader = (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
      <Banknote size={20} color="#1F2937" strokeWidth={2} />
      <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: '#1F2937' }}>
        Lançamentos do mês
      </h3>
    </div>
  );

  if (transactions.length === 0) {
    return (
      <div>
        {sectionHeader}
        <p style={{ textAlign: 'center', padding: '2rem 0', color: '#9CA3AF', fontSize: '0.875rem', margin: 0 }}>
          Nenhum lançamento este mês
        </p>
      </div>
    );
  }

  return (
    <>
      <div>
        {sectionHeader}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '65vh', overflowY: 'auto' }}>
          {sortedGroups.map(dateKey => (
            <div key={dateKey}>
              <h4 style={{
                margin: '0 0 0.5rem 0', fontSize: '0.7rem', fontWeight: 600,
                color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.07em',
              }}>
                {formatDateGroup(dateKey)}
              </h4>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', listStyle: 'none', margin: 0, padding: 0 }}>
                {groupedTransactions[dateKey].map(t => (
                  <li
                    key={t.id}
                    style={{ background: '#ECEFF7', border: '1px solid #F3F4F6', borderRadius: '12px', padding: '0.75rem 0.875rem' }}
                  >
                    {editingId === t.id ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <input
                          type="text"
                          value={editedDescription}
                          onChange={e => setEditedDescription(e.target.value)}
                          placeholder="Descrição"
                          style={{ minHeight: '40px', padding: '0.45rem 0.75rem', fontSize: '0.875rem' }}
                        />
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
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
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button
                            onClick={handleCancel}
                            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', background: '#F3F4F6', color: '#6B7280', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '0.825rem', minHeight: '38px', cursor: 'pointer' }}
                          >
                            <X size={14} strokeWidth={2.5} /> Cancelar
                          </button>
                          <button
                            onClick={() => handleSave(t)}
                            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', background: '#2563EB', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '0.825rem', fontWeight: 600, minHeight: '38px', cursor: 'pointer' }}
                          >
                            <Check size={14} strokeWidth={2.5} /> Salvar
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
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
                            <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#1F2937', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {t.description}
                            </span>
                            <span style={{ fontSize: '0.7rem', color: '#9CA3AF' }}>
                              {t.isCreditCard ? 'Cartão' : 'Débito'}
                            </span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                          <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#DC2626', whiteSpace: 'nowrap' }}>
                            − {fmt(t.amount)}
                          </span>
                          <button
                            onClick={() => handleEdit(t)}
                            aria-label="Editar"
                            style={{ background: 'transparent', border: 'none', padding: '4px', minHeight: 'auto', color: '#D1D5DB', cursor: 'pointer', borderRadius: '6px', transition: 'color 0.15s ease' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#2563EB'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#D1D5DB'; }}
                          >
                            <Pencil size={15} strokeWidth={2} />
                          </button>
                          <button
                            onClick={() => setPendingDelete({ id: t.id, description: t.description })}
                            aria-label="Excluir"
                            style={{ background: 'transparent', border: 'none', padding: '4px', minHeight: 'auto', color: '#D1D5DB', cursor: 'pointer', borderRadius: '6px', transition: 'color 0.15s ease' }}
                            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#DC2626'; }}
                            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#D1D5DB'; }}
                          >
                            <Trash2 size={15} strokeWidth={2} />
                          </button>
                        </div>
                      </div>
                    )}
>>>>>>> develop
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
<<<<<<< HEAD
      )}
    </section>
=======
      </div>

      {/* MODAL DE CONFIRMAÇÃO DE EXCLUSÃO */}
      {pendingDelete && (
        <div
          onClick={() => setPendingDelete(null)}
          style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#FFFFFF', borderRadius: '20px 20px 0 0', width: '100%', maxWidth: '480px',
              padding: '1.5rem 1.25rem',
              paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
              boxShadow: '0 -4px 32px rgba(0,0,0,0.12)',
            }}
          >
            {/* Ícone */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1rem' }}>
              <div style={{ width: '52px', height: '52px', borderRadius: '16px', background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Trash2 size={24} color="#DC2626" strokeWidth={2} />
              </div>
            </div>

            {/* Texto */}
            <p style={{ margin: '0 0 0.375rem 0', fontSize: '1rem', fontWeight: 700, color: '#171B1E', textAlign: 'center' }}>
              Excluir lançamento?
            </p>
            <p style={{ margin: '0 0 1.5rem 0', fontSize: '0.875rem', color: '#6E7681', textAlign: 'center', lineHeight: 1.5 }}>
              "<strong style={{ color: '#171B1E' }}>{pendingDelete.description}</strong>" será removido e não poderá ser recuperado.
            </p>

            {/* Botões */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              <button
                onClick={confirmDelete}
                style={{ width: '100%', minHeight: '48px', background: '#DC2626', color: '#FFFFFF', border: 'none', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer' }}
              >
                Sim, excluir
              </button>
              <button
                onClick={() => setPendingDelete(null)}
                style={{ width: '100%', minHeight: '48px', background: '#F0F2F5', color: '#171B1E', border: 'none', borderRadius: '12px', fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer' }}
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
>>>>>>> develop
  );
};
