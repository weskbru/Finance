import React, { useState } from 'react';
<<<<<<< HEAD
=======
import { Settings, AlertTriangle, TrendingDown, TrendingUp, X, Check } from './icons';
>>>>>>> develop
import type { AlertSettings } from '../data/types';

interface SummaryProps {
  totalSpent: number;
  budget: number;
  onSetBudget: (budget: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlerts: any;
}

<<<<<<< HEAD
const AlertMessage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 text-sm">
    <span className="text-lg">⚠️</span>
    <span>{children}</span>
=======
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
>>>>>>> develop
  </div>
);

export const Summary: React.FC<SummaryProps> = ({
<<<<<<< HEAD
  totalSpent,
  budget,
  onSetBudget,
  alertSettings,
  onSetAlertSettings,
  activeAlerts
}) => {
  const currentMonth = new Date().toLocaleString('pt-BR', { month: 'long' });
  const [showSettings, setShowSettings] = useState(false);

  const freeMoney = budget - totalSpent;

  const updateSetting = <K extends keyof AlertSettings>(
    key: K,
    value: AlertSettings[K]
  ) => {
    onSetAlertSettings({ ...alertSettings, [key]: value });
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xs uppercase tracking-wider text-slate-500">
            Total gasto em {currentMonth}
          </h2>

          <p className="text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            {totalSpent.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            })}
          </p>
        </div>

        <button
          onClick={() => setShowSettings(!showSettings)}
          aria-label="Configurações"
          className="text-slate-400 hover:text-sky-500 text-xl"
        >
          ⚙️
        </button>
      </div>

      {/* DINHEIRO LIVRE */}
      {budget > 0 && (
        <div className="rounded-lg bg-slate-100 dark:bg-slate-700 p-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-slate-500">
              Dinheiro livre
            </span>

            <span
              className={`text-lg font-bold ${
                freeMoney < 0
                  ? 'text-red-500'
                  : 'text-green-600 dark:text-green-400'
              }`}
            >
              {freeMoney.toLocaleString('pt-BR', {
                style: 'currency',
                currency: 'BRL'
              })}
            </span>
          </div>
        </div>
      )}

      {/* ALERTAS ATIVOS */}
      <div className="space-y-2">
        {activeAlerts.psychologicalLimit && (
          <AlertMessage>
            Você atingiu o limite psicológico de dinheiro livre.
          </AlertMessage>
        )}

        {activeAlerts.spendingVelocity && (
          <AlertMessage>
            Você gastou {alertSettings.spendingVelocityPercentage}% do
            orçamento antes do dia {alertSettings.spendingVelocityDay}.
          </AlertMessage>
        )}
      </div>

      {/* CONFIGURAÇÕES */}
      {showSettings && (
        <div className="border-t pt-6 space-y-6">
          <h4 className="font-semibold text-slate-800 dark:text-slate-200">
            Orçamento e Alertas
          </h4>

          {/* ORÇAMENTO */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Orçamento mensal (R$)
            </label>

            <input
              type="text"
              inputMode="decimal"
              defaultValue={budget || ''}
              onBlur={e =>
                onSetBudget(
                  parseFloat(e.target.value.replace(',', '.')) || 0
                )
              }
              placeholder="Ex: 4000"
              className="w-full px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-700 focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          {/* ALERTAS */}
          <div className="space-y-4">
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={alertSettings.weekendSummaryEnabled}
                onChange={e =>
                  updateSetting(
                    'weekendSummaryEnabled',
                    e.target.checked
                  )
                }
              />
              Exibir resumo do fim de semana
            </label>

            <div className="space-y-2">
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={alertSettings.psychologicalLimitEnabled}
                  onChange={e =>
                    updateSetting(
                      'psychologicalLimitEnabled',
                      e.target.checked
                    )
                  }
                />
                Limite psicológico
              </label>

              <input
                type="text"
                inputMode="decimal"
                defaultValue={alertSettings.psychologicalLimitThreshold}
                onBlur={e =>
                  updateSetting(
                    'psychologicalLimitThreshold',
                    parseFloat(e.target.value) || 0
                  )
                }
                placeholder="Valor em R$"
                className="w-full px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-700"
              />
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-3 text-sm">
                <input
                  type="checkbox"
                  checked={alertSettings.spendingVelocityEnabled}
                  onChange={e =>
                    updateSetting(
                      'spendingVelocityEnabled',
                      e.target.checked
                    )
                  }
                />
                Velocidade de gasto
              </label>

              <div className="flex gap-2">
                <input
                  type="text"
                  inputMode="decimal"
                  defaultValue={
                    alertSettings.spendingVelocityPercentage
                  }
                  onBlur={e =>
                    updateSetting(
                      'spendingVelocityPercentage',
                      parseFloat(e.target.value) || 0
                    )
                  }
                  placeholder="%"
                  className="w-1/2 px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-700"
                />

                <input
                  type="number"
                  defaultValue={alertSettings.spendingVelocityDay}
                  onBlur={e =>
                    updateSetting(
                      'spendingVelocityDay',
                      parseInt(e.target.value) || 0
                    )
                  }
                  placeholder="Dia"
                  className="w-1/2 px-3 py-2 rounded-md bg-slate-100 dark:bg-slate-700"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
=======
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
>>>>>>> develop
  );
};
