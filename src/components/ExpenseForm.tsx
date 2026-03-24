import React, { useRef, useState, useEffect } from 'react';
import { Plus, CreditCard, Banknote, X } from './icons';

interface AddTransactionFormProps {
  onAddTransaction: (data: {
    amount: number;
    description?: string;
    isCreditCard: boolean;
  }) => void;
  open?: boolean;
  onClose?: () => void;
}

export const AddTransactionForm: React.FC<AddTransactionFormProps> = ({
  onAddTransaction, open: externalOpen, onClose: externalClose,
}) => {
  const isControlled = externalOpen !== undefined;
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = isControlled ? externalOpen! : internalOpen;

  const [amount, setAmount]             = useState('');
  const [description, setDescription]   = useState('');
  const [isCreditCard, setIsCreditCard] = useState(false);
  const amountInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => { setAmount(''); setDescription(''); setIsCreditCard(false); };

  const closeForm = () => {
    if (isControlled) externalClose?.();
    else setInternalOpen(false);
    resetForm();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount.replace(',', '.'));
    if (isNaN(numericAmount) || numericAmount <= 0) return;
    onAddTransaction({ amount: numericAmount, description: description.trim() || undefined, isCreditCard });
    closeForm();
  };

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => amountInputRef.current?.focus(), 80);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeForm(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <>
      {/* FAB — só aparece quando não controlado externamente */}
      {!isControlled && !isOpen && (
        <button
          onClick={() => setInternalOpen(true)}
          aria-label="Adicionar gasto"
          style={{
            position: 'fixed', bottom: '1.5rem', right: '1.5rem', zIndex: 50,
            width: '56px', height: '56px', borderRadius: '16px',
            background: '#005FAD', color: '#fff', border: 'none',
            boxShadow: '0 4px 24px rgba(0,95,173,0.40)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', minHeight: 'auto',
          }}
        >
          <Plus size={28} strokeWidth={2.5} />
        </button>
      )}

      {/* OVERLAY + FORM */}
      {isOpen && (
        <div
          onClick={closeForm}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(0,0,0,0.5)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          }}
        >
          <form
            onSubmit={handleSubmit}
            onClick={e => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: '480px',
              background: '#FFFFFF',
              borderRadius: '20px 20px 0 0',
              boxShadow: '0 -4px 32px rgba(0,0,0,0.15)',
              display: 'flex', flexDirection: 'column', gap: '1rem',
              padding: '1.25rem 1.25rem',
              paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom))',
            }}
          >
            {/* HEADER */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#EEF4FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Plus size={20} color="#005FAD" strokeWidth={2.5} />
                </div>
                <div>
                  <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700, color: '#171B1E', lineHeight: 1.2 }}>
                    Nova despesa
                  </h2>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#6E7681' }}>Registre um gasto agora</p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeForm}
                style={{ background: '#F0F2F5', border: 'none', borderRadius: '8px', width: '32px', height: '32px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0 }}
              >
                <X size={16} color="#6E7681" strokeWidth={2} />
              </button>
            </div>

            {/* VALOR */}
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)',
                color: '#9CA3AF', fontWeight: 600, fontSize: '0.95rem', pointerEvents: 'none',
              }}>
                R$
              </span>
              <input
                ref={amountInputRef}
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0,00"
                style={{ paddingLeft: '2.75rem', fontSize: '1.3rem', fontWeight: 700, height: '52px', minHeight: 'auto' }}
              />
            </div>

            {/* DESCRIÇÃO */}
            <input
              type="text"
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Descrição (opcional)"
              style={{ fontSize: '0.9rem', height: '48px', minHeight: 'auto' }}
            />

            {/* TIPO DE PAGAMENTO */}
            <button
              type="button"
              onClick={() => setIsCreditCard(c => !c)}
              style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.75rem 1rem', minHeight: 'auto',
                background: isCreditCard ? '#EEF4FF' : '#F7F8FA',
                border: `1.5px solid ${isCreditCard ? '#A8CAF5' : '#DDE3EA'}`,
                borderRadius: '12px', cursor: 'pointer',
                textAlign: 'left', width: '100%',
                transition: 'all 0.15s ease',
              }}
            >
              {isCreditCard
                ? <CreditCard size={20} color="#005FAD" strokeWidth={2} />
                : <Banknote   size={20} color="#6E7681" strokeWidth={2} />
              }
              <div>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: isCreditCard ? '#005FAD' : '#171B1E', display: 'block', lineHeight: 1.3 }}>
                  {isCreditCard ? 'Cartão de crédito' : 'Dinheiro / Débito'}
                </span>
                <span style={{ fontSize: '0.72rem', color: '#6E7681' }}>
                  {isCreditCard ? 'Toque para trocar para débito' : 'Toque para trocar para cartão'}
                </span>
              </div>
            </button>

            {/* BOTÕES */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '0.25rem' }}>
              <button
                type="submit"
                style={{
                  width: '100%', minHeight: '52px', height: '52px',
                  background: '#005FAD', color: '#FFFFFF',
                  border: 'none', borderRadius: '14px',
                  fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                  boxShadow: '0 2px 12px rgba(0,95,173,0.3)',
                }}
              >
                <Plus size={18} strokeWidth={2.5} color="#FFFFFF" />
                Salvar despesa
              </button>
              <button
                type="button"
                onClick={closeForm}
                style={{
                  width: '100%', minHeight: '48px', height: '48px',
                  background: '#F0F2F5', color: '#6E7681',
                  border: 'none', borderRadius: '14px',
                  fontSize: '0.9rem', fontWeight: 600, cursor: 'pointer',
                }}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};
