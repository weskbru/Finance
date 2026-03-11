import React, { useRef, useState, useEffect } from 'react';
import { Plus, CreditCard, Banknote } from './icons';

interface AddTransactionFormProps {
  onAddTransaction: (data: {
    amount: number;
    description?: string;
    isCreditCard: boolean;
  }) => void;
}

export const AddTransactionForm: React.FC<AddTransactionFormProps> = ({ onAddTransaction }) => {
  const [isOpen, setIsOpen]           = useState(false);
  const [amount, setAmount]           = useState('');
  const [description, setDescription] = useState('');
  const [isCreditCard, setIsCreditCard] = useState(false);
  const amountInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => { setAmount(''); setDescription(''); setIsCreditCard(false); };
  const closeForm = () => { setIsOpen(false); resetForm(); };
  const openForm  = () => { setIsOpen(true); setTimeout(() => amountInputRef.current?.focus(), 0); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount.replace(',', '.'));
    if (isNaN(numericAmount) || numericAmount <= 0) return;
    onAddTransaction({ amount: numericAmount, description: description.trim() || undefined, isCreditCard });
    closeForm();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeForm(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <>
      {/* FAB */}
      {!isOpen && (
        <button
          onClick={openForm}
          aria-label="Adicionar gasto"
          className="fixed bottom-6 right-6 z-50"
          style={{
            width: '56px', height: '56px', borderRadius: '16px',
            background: '#2563EB', color: '#fff', border: 'none',
            boxShadow: '0 4px 24px rgba(37,99,235,0.40)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            minHeight: 'auto',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)';
            (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 28px rgba(37,99,235,0.50)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
            (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(37,99,235,0.40)';
          }}
        >
          <Plus size={28} strokeWidth={2.5} />
        </button>
      )}

      {/* OVERLAY + FORM */}
      {isOpen && (
        <div
          className="fixed inset-0 flex items-end sm:items-center justify-center z-40"
          style={{ background: 'rgba(31, 41, 55, 0.25)', backdropFilter: 'blur(4px)' }}
          onClick={closeForm}
        >
          <form
            onSubmit={handleSubmit}
            onClick={e => e.stopPropagation()}
            className="w-full sm:max-w-md flex flex-col gap-4"
            style={{
              background: '#FFFFFF', padding: '1.5rem',
              borderRadius: '16px 16px 0 0',
              boxShadow: '0 -4px 24px rgba(0,0,0,0.10)',
              border: '1px solid #E5E7EB', borderBottom: 'none',
            }}
          >
            {/* HEADER */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Plus size={20} color="#2563EB" strokeWidth={2.5} />
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#1F2937', lineHeight: 1.2 }}>
                  Nova despesa
                </h2>
                <p style={{ margin: 0, fontSize: '0.75rem', color: '#9CA3AF' }}>Registre um gasto agora</p>
              </div>
            </div>

            {/* VALOR */}
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', fontWeight: 600, fontSize: '0.95rem', pointerEvents: 'none' }}>
                R$
              </span>
              <input
                ref={amountInputRef}
                type="text" inputMode="decimal"
                value={amount} onChange={e => setAmount(e.target.value)}
                placeholder="0,00"
                style={{ paddingLeft: '2.75rem', fontSize: '1.2rem', fontWeight: 700 }}
              />
            </div>

            {/* DESCRIÇÃO */}
            <input
              type="text"
              value={description} onChange={e => setDescription(e.target.value)}
              placeholder="Descrição (opcional)"
              style={{ fontSize: '0.9rem' }}
            />

            {/* TIPO DE PAGAMENTO — toggle */}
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
                : <Banknote   size={20} color="#9CA3AF" strokeWidth={2} />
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
            <div className="flex items-center justify-between">
              <button
                type="button" onClick={closeForm}
                style={{ padding: '0.5rem 1rem', background: 'transparent', color: '#6B7280', border: 'none', fontSize: '0.875rem', minHeight: 'auto' }}
              >
                Cancelar
              </button>
              <button
                type="submit"
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.375rem',
                  padding: '0.6rem 1.5rem', background: '#2563EB', color: '#fff',
                  borderRadius: '10px', fontWeight: 600, fontSize: '0.9rem',
                  minHeight: '44px', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
                  border: 'none', cursor: 'pointer', transition: 'background 0.15s ease',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#1D4ED8'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#2563EB'; }}
              >
                <Plus size={18} strokeWidth={2.5} />
                Salvar
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};
