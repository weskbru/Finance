import React, { useState } from 'react';
import type { AlertSettings } from '../data/types';

interface SummaryProps {
  totalSpent: number;
  budget: number;
  onSetBudget: (budget: number) => void;
  alertSettings: AlertSettings;
  onSetAlertSettings: (settings: AlertSettings) => void;
  activeAlerts: any;
}

const AlertMessage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-start gap-2 p-3 rounded-lg bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 text-sm">
    <span className="text-lg">⚠️</span>
    <span>{children}</span>
  </div>
);

export const Summary: React.FC<SummaryProps> = ({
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
  );
};
