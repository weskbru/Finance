import React, { useState } from 'react';
import type { Transaction } from '../data/types';

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: number) => void;
  onUpdateTransaction: (transaction: Transaction) => void;
}

const formatDateGroup = (dateStr: string): string => {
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

  const handleEdit = (t: Transaction) => {
    setEditingId(t.id);
    setEditedDescription(t.description);
    setEditedAmount(String(t.amount));
    setEditedIsCreditCard(t.isCreditCard);
  };

  const handleCancel = () => {
    setEditingId(null);
  };

  const handleSave = (transaction: Transaction) => {
    const numericAmount = parseFloat(editedAmount.replace(',', '.'));
    if (!editedDescription || !numericAmount || numericAmount <= 0) return;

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
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
