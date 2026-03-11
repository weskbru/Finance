import React, { useState } from 'react';
import { CreditCard, Settings, AlertTriangle } from './icons';
import type { AlertSettings } from '../data/types';

interface CreditCardTrackerProps {
  limit: number;
  currentSpending: number;
  onSetLimit: (limit: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlert: boolean;
}

export const CreditCardTracker: React.FC<CreditCardTrackerProps> = ({
  limit, currentSpending, onSetLimit, alertSettings, onSetAlertSettings, activeAlert,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newLimit, setNewLimit] = useState(String(limit));
  const [showSettings, setShowSettings] = useState(false);

  const percentage = limit > 0 ? (currentSpending / limit) * 100 : 0;

  const getBarColor = () => {
    if (percentage > 100) return '#DC2626';
    if (percentage > 85)  return '#EA580C';
    if (percentage > 60)  return '#D97706';
    return '#2563EB';
  };

  const handleSetLimit = () => {
    const n = parseFloat(newLimit.replace(',', '.'));
    if (!isNaN(n) && n > 0) onSetLimit(n);
    setIsEditing(false);
  };

  const updateSetting = <K extends keyof AlertSettings>(key: K, value: AlertSettings[K]) =>
    onSetAlertSettings({ ...alertSettings, [key]: value });

  return (
    <div className="bg-white p-5 rounded-xl h-full" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

      {/* HEADER */}
      <div className="flex justify-between items-center mb-2">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CreditCard size={20} color="#1F2937" strokeWidth={2} />
          <h3 className="text-base font-semibold" style={{ color: '#1F2937', margin: 0 }}>
            Cartão de Crédito
          </h3>
        </div>
        <button
          onClick={() => setShowSettings(!showSettings)}
          aria-label="Configurações do cartão"
          style={{
            background: showSettings ? '#EFF6FF' : 'transparent',
            border: showSettings ? '1px solid #BFDBFE' : 'none',
            borderRadius: '6px', padding: '4px', minHeight: 'auto',
            color: showSettings ? '#2563EB' : '#9CA3AF',
            cursor: 'pointer', transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { if (!showSettings) (e.currentTarget as HTMLElement).style.color = '#2563EB'; }}
          onMouseLeave={e => { if (!showSettings) (e.currentTarget as HTMLElement).style.color = '#9CA3AF'; }}
        >
          <Settings size={18} strokeWidth={2} />
        </button>
      </div>

      {/* LIMITE */}
      <div className="text-sm" style={{ color: '#6B7280', marginBottom: '0.25rem' }}>
        Limite:{' '}
        {isEditing ? (
          <input
            type="text" inputMode="decimal" value={newLimit}
            onChange={e => setNewLimit(e.target.value)}
            onBlur={handleSetLimit}
            onKeyDown={e => e.key === 'Enter' && handleSetLimit()}
            style={{ width: '6rem', marginLeft: '0.25rem', padding: '0.2rem 0.5rem', minHeight: 'auto', background: '#F9FAFB', border: '1.5px solid #BFDBFE', borderRadius: '6px', color: '#1F2937', fontSize: '0.875rem', textAlign: 'right' }}
            autoFocus
          />
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            style={{ background: 'transparent', border: 'none', padding: 0, minHeight: 'auto', fontWeight: 700, color: '#1F2937', fontSize: '0.875rem', cursor: 'pointer' }}
          >
            {limit.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </button>
        )}
      </div>

      {/* ALERTA */}
      {activeAlert && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 0.75rem', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '8px', marginBottom: '0.75rem' }}>
          <AlertTriangle size={14} color="#D97706" strokeWidth={2} style={{ flexShrink: 0 }} />
          <span style={{ fontSize: '0.78rem', color: '#D97706', fontWeight: 500 }}>
            Limite atingido antes do dia {alertSettings.cardTooEarlyDay}
          </span>
        </div>
      )}

      {/* BARRA DE PROGRESSO */}
      <div className="mt-3">
        <div className="flex justify-between text-xs mb-1.5" style={{ color: '#6B7280' }}>
          <span>{currentSpending.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>
          <span style={{ fontWeight: 700, color: percentage > 85 ? '#DC2626' : '#1F2937' }}>
            {Math.round(percentage)}%
          </span>
        </div>

        <div className="w-full rounded-full" style={{ background: '#F3F4F6', height: '10px' }}>
          <div
            className="rounded-full transition-all duration-500"
            style={{ height: '10px', width: `${Math.min(percentage, 100)}%`, backgroundColor: getBarColor() }}
          />
        </div>

        {percentage > 100 && (
          <p className="text-xs mt-2 text-center font-semibold" style={{ color: '#DC2626' }}>
            Excedeu {(currentSpending - limit).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
        )}
      </div>

      {/* CONFIGURAÇÕES */}
      {showSettings && (
        <div className="mt-4 pt-4 space-y-3" style={{ borderTop: '1px solid #F3F4F6' }}>
          <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.72rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Alertas
          </h4>
          <label className="flex items-center gap-2 text-sm" style={{ color: '#374151', flexWrap: 'wrap' }}>
            <input
              type="checkbox"
              checked={alertSettings.cardTooEarlyEnabled}
              onChange={e => updateSetting('cardTooEarlyEnabled', e.target.checked)}
              style={{ width: '16px', height: '16px', minWidth: '16px', minHeight: '16px', padding: 0 }}
            />
            Gastar mais de
            <input
              type="text" inputMode="decimal"
              defaultValue={alertSettings.cardTooEarlyAmount}
              onBlur={e => updateSetting('cardTooEarlyAmount', parseFloat((e.target as HTMLInputElement).value.replace(',', '.')) || 0)}
              style={{ width: '5rem', padding: '0.2rem 0.5rem', minHeight: 'auto', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '6px', color: '#1F2937', fontSize: '0.8rem', textAlign: 'right' }}
            />
            até dia
            <input
              type="number"
              defaultValue={alertSettings.cardTooEarlyDay}
              onBlur={e => updateSetting('cardTooEarlyDay', parseInt((e.target as HTMLInputElement).value) || 0)}
              style={{ width: '3.5rem', padding: '0.2rem 0.5rem', minHeight: 'auto', background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: '6px', color: '#1F2937', fontSize: '0.8rem', textAlign: 'right' }}
            />
          </label>
        </div>
      )}
    </div>
  );
};
