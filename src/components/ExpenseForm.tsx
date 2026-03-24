import React, { useRef, useState, useEffect } from 'react';
<<<<<<< HEAD
=======
import { Plus, CreditCard, Banknote, X } from './icons';
>>>>>>> develop

interface AddTransactionFormProps {
  onAddTransaction: (data: {
    amount: number;
    description?: string;
    isCreditCard: boolean;
  }) => void;
<<<<<<< HEAD
}

export const AddTransactionForm: React.FC<AddTransactionFormProps> = ({
  onAddTransaction,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [isCreditCard, setIsCreditCard] = useState(false);

  const amountInputRef = useRef<HTMLInputElement>(null);

  const resetForm = () => {
    setAmount('');
    setDescription('');
    setIsCreditCard(false);
  };

  const closeForm = () => {
    setIsOpen(false);
    resetForm();
  };

  const openForm = () => {
    setIsOpen(true);
    setTimeout(() => amountInputRef.current?.focus(), 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const numericAmount = parseFloat(amount.replace(',', '.'));
    if (isNaN(numericAmount) || numericAmount <= 0) return;

    onAddTransaction({
      amount: numericAmount,
      description: description.trim() || undefined,
      isCreditCard,
    });

    closeForm();
  };

  // Fecha ao pressionar ESC
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeForm();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
=======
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
>>>>>>> develop
  }, [isOpen]);

  return (
    <>
<<<<<<< HEAD
      {/* FAB — ÍCONE FLUTUANTE */}
      {!isOpen && (
        <button
          onClick={openForm}
          aria-label="Adicionar gasto"
          className="fixed bottom-6 right-6 w-14 h-14 flex items-center justify-center bg-sky-600 text-white rounded-2xl shadow-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500 z-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m7-7H5" />
          </svg>
        </button>
      )}

      {/* OVERLAY */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-end sm:items-center justify-center z-40"
          onClick={closeForm}
        >
          {/* FORMULÁRIO */}
          <form
            onSubmit={handleSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-white dark:bg-slate-800 p-5 rounded-t-2xl sm:rounded-2xl shadow-xl flex flex-col gap-4"
          >
            {/* VALOR */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
=======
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
>>>>>>> develop
                R$
              </span>
              <input
                ref={amountInputRef}
                type="text"
                inputMode="decimal"
                value={amount}
<<<<<<< HEAD
                onChange={(e) => setAmount(e.target.value)}
                placeholder="50,00"
                className="w-full pl-9 pr-4 py-3 text-lg font-semibold bg-slate-100 dark:bg-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
=======
                onChange={e => setAmount(e.target.value)}
                placeholder="0,00"
                style={{ paddingLeft: '2.75rem', fontSize: '1.3rem', fontWeight: 700, height: '52px', minHeight: 'auto' }}
>>>>>>> develop
              />
            </div>

            {/* DESCRIÇÃO */}
            <input
              type="text"
              value={description}
<<<<<<< HEAD
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Descrição (opcional)"
              className="w-full px-4 py-2.5 text-sm bg-slate-100 dark:bg-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
            />

            {/* AÇÕES */}
            <div className="flex items-center justify-between">
              {/* CARTÃO */}
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <div className="relative">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isCreditCard}
                    onChange={() => setIsCreditCard(!isCreditCard)}
                  />
                  <div className="w-11 h-6 bg-slate-300 dark:bg-slate-600 rounded-full" />
                  <div
                    className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-transform ${
                      isCreditCard ? 'translate-x-5 bg-sky-500' : 'bg-white'
                    }`}
                  />
                </div>
                <span className="text-sm text-slate-700 dark:text-slate-300">
                  Cartão
                </span>
              </label>

              {/* BOTÕES */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="px-4 py-2 text-sm text-slate-500 hover:text-slate-700"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="px-6 py-2 bg-sky-600 text-white rounded-xl hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  Salvar
                </button>
              </div>
=======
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
>>>>>>> develop
            </div>
          </form>
        </div>
      )}
    </>
  );
};
