import React, { useState } from 'react';
import { Settings, AlertTriangle, TrendingDown, TrendingUp, X, Check } from './icons';
import type { AlertSettings } from '../data/types';

interface SummaryProps {
  totalSpent: number;
  budget: number;
  onSetBudget: (budget: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlerts: any;
}

const fmt = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const SettingRow: React.FC<{
  label: string;
  description: string;
  checked: boolean;
  onToggle: (v: boolean) => void;
  children?: React.ReactNode;
}> = ({ label, description, checked, onToggle, children }) => (
  <div style={{ padding: '0.875rem 0', borderBottom: '1px solid #F0F2F5' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: description || children ? '0.3rem' : 0 }}>
      <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#171B1E' }}>{label}</span>
      {/* Toggle */}
      <button
        onClick={() => onToggle(!checked)}
        style={{
          width: '44px', height: '24px', borderRadius: '12px', border: 'none', padding: 0, cursor: 'pointer', minHeight: 'auto', flexShrink: 0,
          background: checked ? '#005FAD' : '#DDE3EA',
          position: 'relative', transition: 'background 0.2s ease',
        }}
      >
        <span style={{
          position: 'absolute', top: '3px',
          left: checked ? '23px' : '3px',
          width: '18px', height: '18px', borderRadius: '50%',
          background: '#FFFFFF',
          transition: 'left 0.2s ease',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }} />
      </button>
    </div>
    {description && (
      <p style={{ margin: 0, fontSize: '0.75rem', color: '#6E7681', lineHeight: 1.4 }}>{description}</p>
    )}
    {checked && children && (
      <div style={{ marginTop: '0.625rem' }}>{children}</div>
    )}
  </div>
);

export const Summary: React.FC<SummaryProps> = ({
  totalSpent, budget, onSetBudget, alertSettings, onSetAlertSettings, activeAlerts,
}) => {
  const currentMonth = new Date().toLocaleString('pt-BR', { month: 'long' });
  const [showSettings, setShowSettings] = useState(false);
  const [budgetDraft, setBudgetDraft] = useState(budget > 0 ? String(budget) : '');

  const freeMoney = budget - totalSpent;
  const percentage = budget > 0 ? Math.min((totalSpent / budget) * 100, 100) : 0;

  const update = <K extends keyof AlertSettings>(key: K, value: AlertSettings[K]) =>
    onSetAlertSettings({ ...alertSettings, [key]: value });

  const saveBudget = () => {
    const val = parseFloat(budgetDraft.replace(',', '.'));
    onSetBudget(!isNaN(val) && val > 0 ? val : 0);
  };

  return (
    <>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>

        {/* HEADER */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <p style={{ margin: '0 0 0.25rem 0', fontSize: '0.72rem', color: '#6E7681', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Total gasto em {currentMonth}
            </p>
            <p style={{ margin: 0, fontSize: '2rem', fontWeight: 700, color: '#171B1E', lineHeight: 1 }}>
              {fmt(totalSpent)}
            </p>
          </div>
          <button
            onClick={() => setShowSettings(true)}
            aria-label="Configurações"
            style={{ background: '#F0F2F5', border: 'none', borderRadius: '8px', width: '36px', height: '36px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0, flexShrink: 0 }}
          >
            <Settings size={18} color="#6E7681" strokeWidth={2} />
          </button>
        </div>

        {/* BARRA DE PROGRESSO (só aparece se tiver orçamento) */}
        {budget > 0 && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.375rem' }}>
              <span style={{ fontSize: '0.75rem', color: '#6E7681' }}>
                {fmt(totalSpent)} de {fmt(budget)}
              </span>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: percentage >= 90 ? '#BA1A1A' : percentage >= 70 ? '#AA6800' : '#006C4C' }}>
                {Math.round(percentage)}%
              </span>
            </div>
            <div style={{ background: '#DDE3EA', borderRadius: '6px', height: '8px' }}>
              <div style={{
                height: '8px', borderRadius: '6px',
                width: `${percentage}%`,
                background: percentage >= 90 ? '#BA1A1A' : percentage >= 70 ? '#AA6800' : '#005FAD',
                transition: 'width 0.4s ease',
              }} />
            </div>
          </div>
        )}

        {/* DINHEIRO LIVRE */}
        {budget > 0 && (
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.75rem 1rem', borderRadius: '10px',
            background: freeMoney < 0 ? '#FEF2F2' : '#F0FDF4',
            border: `1.5px solid ${freeMoney < 0 ? '#FECACA' : '#BBF7D0'}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {freeMoney < 0
                ? <TrendingUp size={16} color="#DC2626" strokeWidth={2} />
                : <TrendingDown size={16} color="#16A34A" strokeWidth={2} />}
              <span style={{ fontSize: '0.875rem', color: '#6B7280' }}>
                {freeMoney < 0 ? 'Orçamento estourado' : 'Disponível no mês'}
              </span>
            </div>
            <span style={{ fontSize: '1.05rem', fontWeight: 700, color: freeMoney < 0 ? '#DC2626' : '#16A34A' }}>
              {fmt(Math.abs(freeMoney))}
            </span>
          </div>
        )}

        {/* BOTÃO DEFINIR ORÇAMENTO (quando não tem orçamento) */}
        {budget === 0 && (
          <button
            onClick={() => setShowSettings(true)}
            style={{
              background: '#EEF4FF', border: '1.5px dashed #A8CAF5', borderRadius: '10px',
              padding: '0.875rem', cursor: 'pointer', minHeight: 'auto',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            }}
          >
            <span style={{ fontSize: '0.875rem', color: '#005FAD', fontWeight: 600 }}>
              Definir orçamento mensal
            </span>
          </button>
        )}

        {/* ALERTAS ATIVOS */}
        {(activeAlerts.psychologicalLimit || activeAlerts.spendingVelocity) && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {activeAlerts.psychologicalLimit && (
              <div style={{ display: 'flex', gap: '0.5rem', padding: '0.65rem 0.875rem', background: '#FFDDB0', border: '1px solid #FDE68A', borderRadius: '8px' }}>
                <AlertTriangle size={14} color="#D97706" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '0.82rem', color: '#92400E' }}>
                  Dinheiro livre abaixo de {fmt(alertSettings.psychologicalLimitThreshold)} — atenção aos próximos gastos.
                </span>
              </div>
            )}
            {activeAlerts.spendingVelocity && (
              <div style={{ display: 'flex', gap: '0.5rem', padding: '0.65rem 0.875rem', background: '#FFDDB0', border: '1px solid #FDE68A', borderRadius: '8px' }}>
                <AlertTriangle size={14} color="#D97706" strokeWidth={2} style={{ flexShrink: 0, marginTop: '1px' }} />
                <span style={{ fontSize: '0.82rem', color: '#92400E' }}>
                  Você já usou {alertSettings.spendingVelocityPercentage}% do orçamento antes do dia {alertSettings.spendingVelocityDay}.
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL DE CONFIGURAÇÕES */}
      {showSettings && (
        <div
          onClick={() => setShowSettings(false)}
          style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#FFFFFF', borderRadius: '20px 20px 0 0', width: '100%', maxWidth: '480px',
              padding: '1.5rem 1.25rem',
              paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
              boxShadow: '0 -4px 32px rgba(0,0,0,0.12)',
              maxHeight: '85vh', overflowY: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '1rem', fontWeight: 700, color: '#171B1E' }}>Orçamento e Alertas</span>
              <button onClick={() => setShowSettings(false)} style={{ background: '#F0F2F5', border: 'none', borderRadius: '8px', width: '32px', height: '32px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}>
                <X size={16} color="#6E7681" strokeWidth={2} />
              </button>
            </div>

            {/* Orçamento mensal */}
            <div style={{ marginBottom: '0.5rem' }}>
              <p style={{ margin: '0 0 0.35rem 0', fontSize: '0.72rem', fontWeight: 600, color: '#6E7681', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Orçamento mensal
              </p>
              <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.75rem', color: '#6E7681' }}>
                Quanto você pode gastar por mês no total.
              </p>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text" inputMode="decimal"
                  value={budgetDraft}
                  onChange={e => setBudgetDraft(e.target.value)}
                  onBlur={saveBudget}
                  onKeyDown={e => e.key === 'Enter' && saveBudget()}
                  placeholder="Ex: 4000"
                  style={{ flex: 1, background: '#F7F8FA', height: '40px', minHeight: 'auto' }}
                />
                <button onClick={saveBudget} style={{ background: '#005FAD', border: 'none', borderRadius: '8px', width: '40px', height: '40px', minHeight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
                  <Check size={16} color="#FFFFFF" strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Resumo do fim de semana */}
            <SettingRow
              label="Resumo de fim de semana"
              description="Toda segunda-feira, exibe um resumo de quanto você gastou no sábado e domingo."
              checked={alertSettings.weekendSummaryEnabled}
              onToggle={v => update('weekendSummaryEnabled', v)}
            />

            {/* Limite psicológico */}
            <SettingRow
              label="Alerta de saldo baixo"
              description={`Avisa quando o dinheiro disponível no mês cair abaixo de um valor definido.`}
              checked={alertSettings.psychologicalLimitEnabled}
              onToggle={v => update('psychologicalLimitEnabled', v)}
            >
              <div>
                <label style={{ fontSize: '0.75rem', color: '#6E7681', display: 'block', marginBottom: '0.3rem' }}>
                  Me avisa quando restar menos de:
                </label>
                <input
                  type="text" inputMode="decimal"
                  defaultValue={alertSettings.psychologicalLimitThreshold}
                  onBlur={e => update('psychologicalLimitThreshold', parseFloat((e.target as HTMLInputElement).value.replace(',', '.')) || 0)}
                  placeholder="Ex: 200"
                  style={{ background: '#F7F8FA', height: '36px', minHeight: 'auto', width: '140px' }}
                />
              </div>
            </SettingRow>

            {/* Velocidade de gasto */}
            <SettingRow
              label="Alerta de gasto rápido"
              description="Avisa se você gastar muito do orçamento cedo demais no mês."
              checked={alertSettings.spendingVelocityEnabled}
              onToggle={v => update('spendingVelocityEnabled', v)}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.8rem', color: '#6E7681' }}>Se eu gastar mais de</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <input
                      type="text" inputMode="decimal"
                      defaultValue={alertSettings.spendingVelocityPercentage}
                      onBlur={e => update('spendingVelocityPercentage', parseFloat((e.target as HTMLInputElement).value) || 0)}
                      style={{ width: '56px', background: '#F7F8FA', height: '32px', minHeight: 'auto', textAlign: 'center' }}
                    />
                    <span style={{ fontSize: '0.8rem', color: '#6E7681' }}>%</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: '#6E7681' }}>antes do dia</span>
                  <input
                    type="number"
                    defaultValue={alertSettings.spendingVelocityDay}
                    onBlur={e => update('spendingVelocityDay', parseInt((e.target as HTMLInputElement).value) || 0)}
                    style={{ width: '52px', background: '#F7F8FA', height: '32px', minHeight: 'auto', textAlign: 'center' }}
                  />
                </div>
              </div>
            </SettingRow>

          </div>
        </div>
      )}
    </>
  );
};
