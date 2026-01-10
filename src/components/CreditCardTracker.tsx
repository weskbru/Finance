import React, { useState } from 'react';
import type { AlertSettings } from '../data/types';

interface CreditCardTrackerProps {
  limit: number;
  currentSpending: number;
  onSetLimit: (limit: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlert: boolean;
}

const AlertMessage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="mt-3 text-xs text-amber-800 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/50 p-2 rounded-md flex items-center gap-2">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4 flex-shrink-0"
      viewBox="0 0 20 20"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        d="M8.257 3.099c.636-1.21 2.852-1.21 3.488 0l6.237 11.822c.607 1.15-.29 2.579-1.744 2.579H3.764c-1.454 0-2.35-1.428-1.744-2.579L8.257 3.099z"
        clipRule="evenodd"
      />
    </svg>
    <span>{children}</span>
  </div>
);

export const CreditCardTracker: React.FC<CreditCardTrackerProps> = ({
  limit,
  currentSpending,
  onSetLimit,
  alertSettings,
  onSetAlertSettings,
  activeAlert,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newLimit, setNewLimit] = useState(String(limit));
  const [showSettings, setShowSettings] = useState(false);

  const percentage = limit > 0 ? (currentSpending / limit) * 100 : 0;

  const getBarColor = () => {
    if (percentage > 100) return 'bg-red-500';
    if (percentage > 85) return 'bg-orange-500';
    if (percentage > 60) return 'bg-amber-500';
    return 'bg-sky-500';
  };

  const handleSetLimit = () => {
    const numericLimit = parseFloat(newLimit.replace(',', '.'));
    if (!isNaN(numericLimit) && numericLimit > 0) {
      onSetLimit(numericLimit);
    }
    setIsEditing(false);
  };

  const updateSetting = <K extends keyof AlertSettings>(
    key: K,
    value: AlertSettings[K]
  ) => {
    onSetAlertSettings({ ...alertSettings, [key]: value });
  };

  return (
    <div className="bg-slate-800 p-4 rounded-xl shadow-md h-full">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h3 className="text-base font-semibold text-slate-100">
          Cartão de Crédito
        </h3>

        <button
          onClick={() => setShowSettings(!showSettings)}
          className="text-slate-400 hover:text-sky-400"
          aria-label="Configurações do cartão"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c
              1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c
              1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c
              .94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c
              -.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c
              -1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c
              -1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c
              -.94-1.543.826-3.31 2.37-2.37a1.724 1.724 0 002.572-1.065z"
            />
          </svg>
        </button>
      </div>

      {/* LIMITE */}
      <div className="mt-1 text-sm text-slate-400">
        Limite:
        {isEditing ? (
          <input
            type="text"
            inputMode="decimal"
            value={newLimit}
            onChange={(e) => setNewLimit(e.target.value)}
            onBlur={handleSetLimit}
            onKeyDown={(e) => e.key === 'Enter' && handleSetLimit()}
            className="w-24 ml-2 px-2 py-1 bg-slate-700 rounded-md text-right text-slate-100"
            autoFocus
          />
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="ml-1 font-semibold text-slate-100"
          >
            {limit.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </button>
        )}
      </div>

      {/* ALERTA */}
      {activeAlert && (
        <AlertMessage>
          Limite atingido antes do dia {alertSettings.cardTooEarlyDay}
        </AlertMessage>
      )}

      {/* BARRA */}
      <div className="mt-4">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>
            {currentSpending.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </span>
          <span>{Math.round(percentage)}%</span>
        </div>

        <div className="w-full bg-slate-700 rounded-full h-3">
          <div
            className={`h-3 rounded-full transition-all duration-500 ${getBarColor()}`}
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>

        {percentage > 100 && (
          <p className="text-xs mt-2 text-red-400 text-center font-medium">
            Excedeu{' '}
            {(currentSpending - limit).toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL',
            })}
          </p>
        )}
      </div>

      {/* CONFIGURAÇÕES */}
      {showSettings && (
        <div className="mt-4 pt-4 border-t border-slate-700 space-y-3 text-sm">
          <h4 className="font-medium text-slate-300">Alertas</h4>

          <label className="flex items-center gap-2 text-slate-300">
            <input
              type="checkbox"
              checked={alertSettings.cardTooEarlyEnabled}
              onChange={(e) =>
                updateSetting('cardTooEarlyEnabled', e.target.checked)
              }
            />
            Gastar mais de
            <input
              type="text"
              inputMode="decimal"
              defaultValue={alertSettings.cardTooEarlyAmount}
              onBlur={(e) =>
                updateSetting(
                  'cardTooEarlyAmount',
                  parseFloat(e.target.value.replace(',', '.')) || 0
                )
              }
              className="w-20 px-2 py-1 bg-slate-700 rounded-md text-right"
            />
            até dia
            <input
              type="number"
              defaultValue={alertSettings.cardTooEarlyDay}
              onBlur={(e) =>
                updateSetting(
                  'cardTooEarlyDay',
                  parseInt(e.target.value) || 0
                )
              }
              className="w-16 px-2 py-1 bg-slate-700 rounded-md text-right"
            />
          </label>
        </div>
      )}
    </div>
  );
};
