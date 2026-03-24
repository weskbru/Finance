import React from 'react';
import { CreditCard, Banknote } from './icons';
import type { Transaction } from '../data/types';

interface RecentTransactionsProps {
  transactions: Transaction[];
  onViewAll: () => void;
}

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const formatDate = (dateStr: string): string => {
  const today     = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  const d = new Date(dateStr);

  if (d.toDateString() === today.toDateString())     return 'Hoje';
  if (d.toDateString() === yesterday.toDateString()) return 'Ontem';
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' });
};

const PREVIEW_COUNT = 5;

export const RecentTransactions: React.FC<RecentTransactionsProps> = ({ transactions, onViewAll }) => {
  const sorted = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const preview = sorted.slice(0, PREVIEW_COUNT);

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.875rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Banknote size={18} color="#171B1E" strokeWidth={2} />
          <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#171B1E' }}>Lançamentos Recentes</span>
        </div>
        {transactions.length > PREVIEW_COUNT && (
          <button
            onClick={onViewAll}
            style={{ background: 'transparent', border: 'none', padding: '2px 4px', minHeight: 'auto', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, color: '#005FAD' }}
          >
            Ver todos
          </button>
        )}
      </div>

      {transactions.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
          <p style={{ margin: 0, fontSize: '0.875rem', color: '#9CA3AF' }}>Nenhum lançamento este mês</p>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.78rem', color: '#C3C7CF' }}>Toque em + para adicionar um gasto</p>
        </div>
      ) : (
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem', listStyle: 'none', margin: 0, padding: 0 }}>
          {preview.map(t => (
            <li
              key={t.id}
              style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', padding: '0.625rem 0.75rem', background: '#F7F8FA', borderRadius: '10px' }}
            >
              {/* Ícone */}
              <div style={{
                width: '32px', height: '32px', borderRadius: '8px', flexShrink: 0,
                background: t.isCreditCard ? '#EFF6FF' : '#F0FDF4',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {t.isCreditCard
                  ? <CreditCard size={15} color="#2563EB" strokeWidth={2} />
                  : <Banknote   size={15} color="#16A34A" strokeWidth={2} />
                }
              </div>

              {/* Descrição */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 500, color: '#171B1E', display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {t.description || (t.isCreditCard ? 'Cartão de crédito' : 'Débito')}
                </span>
                <span style={{ fontSize: '0.68rem', color: '#9CA3AF' }}>
                  {formatDate(t.date)} · {t.isCreditCard ? 'Cartão' : 'Débito'}
                </span>
              </div>

              {/* Valor */}
              <span style={{ fontSize: '0.875rem', fontWeight: 700, color: '#DC2626', flexShrink: 0 }}>
                − {fmt(t.amount)}
              </span>
            </li>
          ))}
        </ul>
      )}

      {/* Rodapé "ver todos" inline quando cabe */}
      {transactions.length > PREVIEW_COUNT && (
        <button
          onClick={onViewAll}
          style={{
            width: '100%', marginTop: '0.625rem', padding: '0.625rem', minHeight: 'auto',
            background: '#F0F2F5', border: 'none', borderRadius: '10px',
            fontSize: '0.825rem', fontWeight: 600, color: '#6E7681', cursor: 'pointer',
          }}
        >
          Ver todos os {transactions.length} lançamentos
        </button>
      )}
    </div>
  );
};
