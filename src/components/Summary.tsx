import React, { useState } from 'react';
import { Settings, AlertTriangle, DollarSign, TrendingDown } from './icons';
import type { AlertSettings } from '../data/types';

interface SummaryProps {
  totalSpent: number;
  budget: number;
  onSetBudget: (budget: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlerts: any;
}

const AlertBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', padding: '0.65rem 0.875rem', background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: '8px', fontSize: '0.82rem', color: '#92400E' }}>
    <AlertTriangle size={14} color="#D97706" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
    <span>{children}</span>
  </div>
);

export const Summary: React.FC<SummaryProps> = ({
  totalSpent, budget, onSetBudget, alertSettings, onSetAlertSettings, activeAlerts,
}) => {
  const currentMonth = new Date().toLocaleString('pt-BR', { month: 'long' });
  const [showSettings, setShowSettings] = useState(false);

  const freeMoney = budget - totalSpent;

  const updateSetting = <K extends keyof AlertSettings>(key: K, value: AlertSettings[K]) =>
    onSetAlertSettings({ ...alertSettings, [key]: value });

  return (
    <div className="bg-white p-5 rounded-xl space-y-4" style={{ border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>

      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.3rem' }}>
            <DollarSign size={14} color="#9CA3AF" strokeWidth={2} />
            <span style={{ fontSize: '0.72rem', color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Total gasto em {currentMonth}
            </span>
          </div>
          <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#1F2937', lineHeight: 1 }}>
            {totalSpent.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </p>
        </div>

        <button
          onClick={() => setShowSettings(!showSettings)}
          aria-label="Configurações"
          style={{
            background: showSettings ? '#EFF6FF' : 'transparent',
            border: showSettings ? '1px solid #BFDBFE' : 'none',
            borderRadius: '6px', padding: '5px', minHeight: 'auto',
            color: showSettings ? '#2563EB' : '#9CA3AF',
            cursor: 'pointer', transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { if (!showSettings) (e.currentTarget as HTMLElement).style.color = '#2563EB'; }}
          onMouseLeave={e => { if (!showSettings) (e.currentTarget as HTMLElement).style.color = '#9CA3AF'; }}
        >
          <Settings size={18} strokeWidth={2} />
        </button>
      </div>

      {/* DINHEIRO LIVRE */}
      {budget > 0 && (
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0.875rem 1rem', borderRadius: '10px',
          background: freeMoney < 0 ? '#FEF2F2' : '#F0FDF4',
          border: `1.5px solid ${freeMoney < 0 ? '#FECACA' : '#BBF7D0'}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <TrendingDown size={16} color={freeMoney < 0 ? '#DC2626' : '#16A34A'} strokeWidth={2} />
            <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>Dinheiro livre</span>
          </div>
          <span style={{ fontSize: '1.1rem', fontWeight: 700, color: freeMoney < 0 ? '#DC2626' : '#16A34A' }}>
            {freeMoney.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
          </span>
        </div>
      )}

      {/* ALERTAS ATIVOS */}
      {(activeAlerts.psychologicalLimit || activeAlerts.spendingVelocity) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {activeAlerts.psychologicalLimit && (
            <AlertBox>Você atingiu o limite psicológico de dinheiro livre.</AlertBox>
          )}
          {activeAlerts.spendingVelocity && (
            <AlertBox>
              Você gastou {alertSettings.spendingVelocityPercentage}% do orçamento antes do dia {alertSettings.spendingVelocityDay}.
            </AlertBox>
          )}
        </div>
      )}

      {/* CONFIGURAÇÕES */}
      {showSettings && (
        <div className="pt-4 space-y-4" style={{ borderTop: '1px solid #F3F4F6' }}>
          <h4 style={{ margin: 0, fontSize: '0.72rem', fontWeight: 600, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Orçamento e Alertas
          </h4>

          {/* ORÇAMENTO */}
          <div className="space-y-1.5">
            <label style={{ fontSize: '0.825rem', fontWeight: 500, color: '#374151' }}>Orçamento mensal (R$)</label>
            <input
              type="text" inputMode="decimal"
              defaultValue={budget || ''}
              onBlur={e => onSetBudget(parseFloat((e.target as HTMLInputElement).value.replace(',', '.')) || 0)}
              placeholder="Ex: 4000"
              style={{ background: '#F9FAFB' }}
            />
          </div>

          {/* RESUMO FIM DE SEMANA */}
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.825rem', color: '#374151', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={alertSettings.weekendSummaryEnabled}
              onChange={e => updateSetting('weekendSummaryEnabled', e.target.checked)}
              style={{ width: '16px', height: '16px', minWidth: '16px', minHeight: '16px', padding: 0 }}
            />
            Exibir resumo do fim de semana
          </label>

          {/* LIMITE PSICOLÓGICO */}
          <div className="space-y-1.5">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.825rem', color: '#374151', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={alertSettings.psychologicalLimitEnabled}
                onChange={e => updateSetting('psychologicalLimitEnabled', e.target.checked)}
                style={{ width: '16px', height: '16px', minWidth: '16px', minHeight: '16px', padding: 0 }}
              />
              Limite psicológico
            </label>
            <input
              type="text" inputMode="decimal"
              defaultValue={alertSettings.psychologicalLimitThreshold}
              onBlur={e => updateSetting('psychologicalLimitThreshold', parseFloat((e.target as HTMLInputElement).value) || 0)}
              placeholder="Valor em R$"
              style={{ background: '#F9FAFB' }}
            />
          </div>

          {/* VELOCIDADE DE GASTO */}
          <div className="space-y-1.5">
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', fontSize: '0.825rem', color: '#374151', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={alertSettings.spendingVelocityEnabled}
                onChange={e => updateSetting('spendingVelocityEnabled', e.target.checked)}
                style={{ width: '16px', height: '16px', minWidth: '16px', minHeight: '16px', padding: 0 }}
              />
              Velocidade de gasto
            </label>
            <div className="flex gap-2">
              <input
                type="text" inputMode="decimal"
                defaultValue={alertSettings.spendingVelocityPercentage}
                onBlur={e => updateSetting('spendingVelocityPercentage', parseFloat((e.target as HTMLInputElement).value) || 0)}
                placeholder="%"
                style={{ background: '#F9FAFB' }}
              />
              <input
                type="number"
                defaultValue={alertSettings.spendingVelocityDay}
                onBlur={e => updateSetting('spendingVelocityDay', parseInt((e.target as HTMLInputElement).value) || 0)}
                placeholder="Dia"
                style={{ background: '#F9FAFB' }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
