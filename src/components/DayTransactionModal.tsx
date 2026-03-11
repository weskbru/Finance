import React, { useRef, useState, useEffect } from 'react';
import { X, CreditCard, Banknote } from './icons';

interface DayTransactionModalProps {
  isOpen: boolean;
  day: number | null;
  month: number | null;
  year: number | null;
  onClose: () => void;
  onAddTransaction: (data: {
    amount: number;
    description?: string;
    isCreditCard: boolean;
    date: string;
  }) => void;
}

export const DayTransactionModal: React.FC<DayTransactionModalProps> = ({
  isOpen, day, month, year, onClose, onAddTransaction,
}) => {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [isCreditCard, setIsCreditCard] = useState(false);
  const amountInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => { setAmount(''); setDescription(''); setIsCreditCard(false); };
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
      date: new Date(year, month, day).toISOString(),
    });
    handleClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) setTimeout(() => amountInputRef.current?.focus(), 100);
  }, [isOpen]);

  if (!isOpen || day === null || month === null || !year) return null;

  const dateDisplay = new Date(year, month, day).toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long',
  });

  return (
    <div
      className="fixed inset-0 flex items-end sm:items-center justify-center z-50"
      style={{ background: 'rgba(31, 41, 55, 0.25)', backdropFilter: 'blur(4px)' }}
      onClick={handleClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '480px',
          background: '#FFFFFF', color: '#1F2937',
          padding: '1.5rem',
          borderRadius: '16px 16px 0 0',
          boxShadow: '0 -4px 24px rgba(0,0,0,0.10)',
          display: 'flex', flexDirection: 'column', gap: '1.1rem',
          border: '1px solid #E5E7EB', borderBottom: 'none',
        }}
      >
        {/* TÍTULO */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ margin: '0 0 0.2rem 0', fontSize: '1.1rem', fontWeight: 700, color: '#1F2937' }}>
              Nova despesa
            </h2>
            <p style={{ margin: 0, fontSize: '0.8rem', color: '#6B7280', textTransform: 'capitalize' }}>
              {dateDisplay}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            style={{
              background: '#F3F4F6', border: 'none', borderRadius: '8px',
              width: '32px', height: '32px', padding: 0, minHeight: 'auto',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: '#6B7280', transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#E5E7EB'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#F3F4F6'; }}
            aria-label="Fechar"
          >
            <X size={16} strokeWidth={2.5} />
          </button>
        </div>

        {/* VALOR */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, marginBottom: '0.45rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Valor (R$)
          </label>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <span style={{ position: 'absolute', left: '1rem', color: '#9CA3AF', fontSize: '0.95rem', fontWeight: 600, pointerEvents: 'none' }}>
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
        </div>

        {/* DESCRIÇÃO */}
        <div>
          <label style={{ display: 'block', fontSize: '0.72rem', fontWeight: 600, marginBottom: '0.45rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Descrição (opcional)
          </label>
          <input
            type="text" value={description} onChange={e => setDescription(e.target.value)}
            placeholder="Ex: Mercado, Luz, Transporte…"
          />
        </div>

        {/* TIPO DE PAGAMENTO */}
        <button
          type="button"
          onClick={() => setIsCreditCard(c => !c)}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            padding: '0.75rem 1rem',
            background: isCreditCard ? '#EFF6FF' : '#F9FAFB',
            border: `1.5px solid ${isCreditCard ? '#BFDBFE' : '#E5E7EB'}`,
            borderRadius: '10px', cursor: 'pointer', transition: 'all 0.15s ease',
            textAlign: 'left', minHeight: 'auto',
          }}
        >
          {isCreditCard
            ? <CreditCard size={20} color="#2563EB" strokeWidth={2} />
            : <Banknote size={20} color="#9CA3AF" strokeWidth={2} />
          }
          <div>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: isCreditCard ? '#2563EB' : '#1F2937', display: 'block', lineHeight: 1.3 }}>
              {isCreditCard ? 'Cartão de crédito' : 'Dinheiro / débito'}
            </span>
            <span style={{ fontSize: '0.72rem', color: '#9CA3AF' }}>
              {isCreditCard ? 'Toque para trocar para débito' : 'Toque para trocar para cartão'}
            </span>
          </div>
        </button>

        {/* BOTÕES */}
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            type="button" onClick={handleClose}
            style={{
              flex: 1, minHeight: '48px',
              background: '#F3F4F6', color: '#6B7280',
              border: '1.5px solid #E5E7EB', borderRadius: '10px',
              fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer', transition: 'all 0.15s ease',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#E5E7EB'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#F3F4F6'; }}
          >
            Cancelar
          </button>
          <button
            type="submit"
            style={{
              flex: 1, minHeight: '48px',
              background: '#2563EB', color: '#fff',
              border: 'none', borderRadius: '10px',
              fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer',
              transition: 'all 0.15s ease', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#1D4ED8'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#2563EB'; }}
          >
            Adicionar
          </button>
        </div>
      </form>
    </div>
  );
};
