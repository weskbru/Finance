import React, { useRef, useState, useEffect } from 'react';

interface AddTransactionFormProps {
  onAddTransaction: (data: {
    amount: number;
    description?: string;
    isCreditCard: boolean;
  }) => void;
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
  }, [isOpen]);

  return (
    <>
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
                R$
              </span>
              <input
                ref={amountInputRef}
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="50,00"
                className="w-full pl-9 pr-4 py-3 text-lg font-semibold bg-slate-100 dark:bg-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
            </div>

            {/* DESCRIÇÃO */}
            <input
              type="text"
              value={description}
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
            </div>
          </form>
        </div>
      )}
    </>
  );
};
