import React, { useState } from 'react';
<<<<<<< HEAD
=======
import { CreditCard, Settings, AlertTriangle, X, Check } from './icons';
>>>>>>> develop
import type { AlertSettings } from '../data/types';

interface CreditCardTrackerProps {
  limit: number;
  currentSpending: number;
  onSetLimit: (limit: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlert: boolean;
}

<<<<<<< HEAD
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
=======
const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const CreditCardTracker: React.FC<CreditCardTrackerProps> = ({
  limit, currentSpending, onSetLimit, alertSettings, onSetAlertSettings, activeAlert,
}) => {
  const [showSettings, setShowSettings] = useState(false);
  const [limitDraft, setLimitDraft] = useState(limit > 0 ? String(limit) : '');

  const percentage = limit > 0 ? (currentSpending / limit) * 100 : 0;
  const available = limit - currentSpending;

  const barColor = percentage > 100 ? '#BA1A1A' : percentage > 85 ? '#C05500' : percentage > 60 ? '#AA6800' : '#005FAD';

  const saveLimit = () => {
    const n = parseFloat(limitDraft.replace(',', '.'));
    if (!isNaN(n) && n > 0) onSetLimit(n);
  };

  const update = <K extends keyof AlertSettings>(key: K, value: AlertSettings[K]) =>
    onSetAlertSettings({ ...alertSettings, [key]: value });

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>

        {/* HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CreditCard size={18} color="#171B1E" strokeWidth={2} />
            <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#171B1E' }}>Cartão de Crédito</span>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            aria-label="Configurações do cartão"
            style={{ background: '#F0F2F5', border: 'none', borderRadius: '8px', width: '36px', height: '36px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0 }}
          >
            <Settings size={18} color="#6E7681" strokeWidth={2} />
          </button>
        </div>

        {/* ALERTA */}
        {activeAlert && (
          <div style={{ display: 'flex', gap: '0.5rem', padding: '0.65rem 0.875rem', background: '#FFDDB0', border: '1px solid #EFC070', borderRadius: '8px' }}>
            <AlertTriangle size={14} color="#AA6800" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
            <span style={{ fontSize: '0.8rem', color: '#92400E', lineHeight: 1.4 }}>
              Você gastou {fmt(currentSpending)} no cartão antes do dia {alertSettings.cardTooEarlyDay} — verifique seus gastos.
            </span>
          </div>
        )}

        {/* VALORES */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.625rem' }}>
          <div style={{ background: '#F7F8FA', borderRadius: '10px', padding: '0.75rem' }}>
            <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.68rem', color: '#6E7681', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Gasto no cartão
            </p>
            <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: '#171B1E' }}>
              {fmt(currentSpending)}
            </p>
          </div>
          <div style={{ background: available < 0 ? '#FEF2F2' : '#F0FDF4', borderRadius: '10px', padding: '0.75rem' }}>
            <p style={{ margin: '0 0 0.2rem 0', fontSize: '0.68rem', color: '#6E7681', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {available < 0 ? 'Limite excedido' : 'Disponível'}
            </p>
            <p style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700, color: available < 0 ? '#DC2626' : '#16A34A' }}>
              {fmt(Math.abs(available))}
            </p>
          </div>
        </div>

        {/* BARRA DE PROGRESSO */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#6E7681' }}>
              Limite: {fmt(limit)}
            </span>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: percentage > 85 ? '#BA1A1A' : '#6E7681' }}>
              {Math.round(percentage)}% usado
            </span>
          </div>
          <div style={{ background: '#DDE3EA', borderRadius: '6px', height: '8px' }}>
            <div style={{
              height: '8px', borderRadius: '6px',
              width: `${Math.min(percentage, 100)}%`,
              backgroundColor: barColor,
              transition: 'width 0.4s ease',
            }} />
          </div>
          {percentage > 100 && (
            <p style={{ margin: '0.4rem 0 0', fontSize: '0.75rem', color: '#BA1A1A', fontWeight: 600, textAlign: 'center' }}>
              Limite excedido em {fmt(currentSpending - limit)}
            </p>
          )}
        </div>

      </div>

      {/* MODAL DE CONFIGURAÇÕES */}
      {showSettings && (
        <div
          onClick={() => setShowSettings(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 200, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#FFFFFF', borderRadius: '20px 20px 0 0', width: '100%', maxWidth: '480px',
              padding: '1.5rem 1.25rem',
              paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
              boxShadow: '0 -4px 32px rgba(0,0,0,0.12)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '1rem', fontWeight: 700, color: '#171B1E' }}>Configurações do Cartão</span>
              <button onClick={() => setShowSettings(false)} style={{ background: '#F0F2F5', border: 'none', borderRadius: '8px', width: '32px', height: '32px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
                <X size={16} color="#6E7681" strokeWidth={2} />
              </button>
            </div>

            {/* Limite do cartão */}
            <div style={{ marginBottom: '1.25rem' }}>
              <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.72rem', fontWeight: 600, color: '#6E7681', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Limite do cartão
              </p>
              <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.75rem', color: '#6E7681' }}>
                O valor máximo de crédito disponível no seu cartão.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text" inputMode="decimal"
                  value={limitDraft}
                  onChange={e => setLimitDraft(e.target.value)}
                  onBlur={saveLimit}
                  onKeyDown={e => e.key === 'Enter' && saveLimit()}
                  placeholder="Ex: 3000"
                  style={{ flex: 1, background: '#F7F8FA', height: '40px', minHeight: 'auto' }}
                />
                <button onClick={saveLimit} style={{ background: '#005FAD', border: 'none', borderRadius: '8px', width: '40px', height: '40px', minHeight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
                  <Check size={16} color="#FFFFFF" strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Alerta de cartão cedo */}
            <div style={{ padding: '0.875rem 0', borderTop: '1px solid #F0F2F5' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.3rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#171B1E' }}>Alerta de gasto excessivo</span>
                <button
                  onClick={() => update('cardTooEarlyEnabled', !alertSettings.cardTooEarlyEnabled)}
                  style={{
                    width: '44px', height: '24px', borderRadius: '12px', border: 'none', padding: 0, cursor: 'pointer', minHeight: 'auto', flexShrink: 0,
                    background: alertSettings.cardTooEarlyEnabled ? '#005FAD' : '#DDE3EA',
                    position: 'relative', transition: 'background 0.2s ease',
                  }}
                >
                  <span style={{
                    position: 'absolute', top: '3px',
                    left: alertSettings.cardTooEarlyEnabled ? '23px' : '3px',
                    width: '18px', height: '18px', borderRadius: '50%',
                    background: '#FFFFFF', transition: 'left 0.2s ease',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }} />
                </button>
              </div>
              <p style={{ margin: '0 0 0.625rem 0', fontSize: '0.75rem', color: '#6E7681', lineHeight: 1.4 }}>
                Avisa se você gastar muito no cartão antes de uma data definida no mês.
              </p>
              {alertSettings.cardTooEarlyEnabled && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#6E7681', marginBottom: '0.35rem' }}>
                      Limite de gasto (R$)
                    </label>
                    <input
                      type="text" inputMode="decimal"
                      defaultValue={alertSettings.cardTooEarlyAmount}
                      onBlur={e => update('cardTooEarlyAmount', parseFloat((e.target as HTMLInputElement).value.replace(',', '.')) || 0)}
                      placeholder="Ex: 500"
                      style={{ width: '100%', background: '#F7F8FA', height: '44px', minHeight: 'auto' }}
                    />
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.72rem', color: '#9CA3AF' }}>
                      Me avisa se eu gastar mais que esse valor no cartão.
                    </p>
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 600, color: '#6E7681', marginBottom: '0.35rem' }}>
                      Antes do dia do mês
                    </label>
                    <input
                      type="number"
                      defaultValue={alertSettings.cardTooEarlyDay}
                      onBlur={e => update('cardTooEarlyDay', parseInt((e.target as HTMLInputElement).value) || 0)}
                      placeholder="Ex: 15"
                      style={{ width: '100%', background: '#F7F8FA', height: '44px', minHeight: 'auto' }}
                    />
                    <p style={{ margin: '0.3rem 0 0', fontSize: '0.72rem', color: '#9CA3AF' }}>
                      O alerta só dispara se o gasto ocorrer antes dessa data.
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </>
>>>>>>> develop
  );
};
