import React, { useState, useRef, useEffect } from 'react';
import { Pencil, Check, X, DollarSign, CreditCard, Wallet } from './icons';

interface UserProfileProps {
  name: string;
  onSetName: (name: string) => void;
  salary: number;
  onSetSalary: (salary: number) => void;
  monthlyBudget: number;
  creditCardLimit: number;
}

const getGreeting = (): string => {
  const h = new Date().getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
};

const getInitials = (name: string): string => {
  const parts = name.trim().split(' ').filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const fmt = (value: number) =>
  value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const UserProfile: React.FC<UserProfileProps> = ({
  name, onSetName, salary, onSetSalary, monthlyBudget, creditCardLimit,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingName, setEditingName] = useState(false);
  const [editingSalary, setEditingSalary] = useState(false);
  const [draftName, setDraftName] = useState(name);
  const [draftSalary, setDraftSalary] = useState(salary > 0 ? String(salary) : '');
  const nameInputRef = useRef<HTMLInputElement>(null);
  const salaryInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (editingName) setTimeout(() => nameInputRef.current?.focus(), 0); }, [editingName]);
  useEffect(() => { if (editingSalary) setTimeout(() => salaryInputRef.current?.focus(), 0); }, [editingSalary]);

  const saveName = () => {
    const trimmed = draftName.trim();
    if (trimmed) onSetName(trimmed);
    else setDraftName(name);
    setEditingName(false);
  };

  const saveSalary = () => {
    const val = parseFloat(draftSalary.replace(',', '.'));
    if (!isNaN(val) && val >= 0) onSetSalary(val);
    else setDraftSalary(salary > 0 ? String(salary) : '');
    setEditingSalary(false);
  };

  const comprometimento = salary > 0 ? (monthlyBudget / salary) * 100 : null;

  const displayName = name || 'Usuário';
  const initials = getInitials(displayName);

  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.875rem' }}>

        {/* Avatar clicável */}
        <button
          onClick={() => { setModalOpen(true); setDraftName(name); setDraftSalary(salary > 0 ? String(salary) : ''); }}
          aria-label="Ver perfil"
          style={{
            width: '48px', height: '48px', borderRadius: '14px', flexShrink: 0,
            background: 'linear-gradient(135deg, #005FAD 0%, #006C4C 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(0,95,173,0.25)',
            border: 'none', cursor: 'pointer', padding: 0, minHeight: 'auto',
          }}
        >
          <span style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1.05rem', letterSpacing: '-0.01em' }}>
            {initials}
          </span>
        </button>

        {/* Texto */}
        <div style={{ minWidth: 0, flex: 1 }}>
          <p style={{ margin: '0 0 0.15rem 0', fontSize: '0.72rem', color: '#6E7681', fontWeight: 500 }}>
            {getGreeting()}
          </p>
          <span style={{ fontSize: '1rem', fontWeight: 700, color: '#171B1E', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {displayName}
          </span>
        </div>
      </div>

      {/* Modal de perfil */}
      {modalOpen && (
        <div
          onClick={() => setModalOpen(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(0,0,0,0.45)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#FFFFFF',
              borderRadius: '20px 20px 0 0',
              width: '100%', maxWidth: '480px',
              padding: '1.5rem 1.25rem',
              paddingBottom: 'calc(1.5rem + env(safe-area-inset-bottom))',
              boxShadow: '0 -4px 32px rgba(0,0,0,0.12)',
            }}
          >
            {/* Handle + fechar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '1rem', fontWeight: 700, color: '#171B1E' }}>Meu Perfil</span>
              <button
                onClick={() => setModalOpen(false)}
                style={{ background: '#F0F2F5', border: 'none', borderRadius: '8px', width: '32px', height: '32px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0 }}
              >
                <X size={16} color="#6E7681" strokeWidth={2} />
              </button>
            </div>

            {/* Avatar grande */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.25rem' }}>
              <div style={{
                width: '72px', height: '72px', borderRadius: '20px',
                background: 'linear-gradient(135deg, #005FAD 0%, #006C4C 100%)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 16px rgba(0,95,173,0.3)',
              }}>
                <span style={{ color: '#FFFFFF', fontWeight: 700, fontSize: '1.6rem', letterSpacing: '-0.02em' }}>
                  {initials}
                </span>
              </div>
            </div>

            {/* Nome */}
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ margin: '0 0 0.35rem 0', fontSize: '0.72rem', fontWeight: 600, color: '#6E7681', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Nome
              </p>
              {editingName ? (
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input
                    ref={nameInputRef}
                    value={draftName}
                    onChange={e => setDraftName(e.target.value)}
                    onBlur={saveName}
                    onKeyDown={e => { if (e.key === 'Enter') saveName(); if (e.key === 'Escape') { setDraftName(name); setEditingName(false); } }}
                    maxLength={40}
                    style={{
                      flex: 1, padding: '0.45rem 0.75rem', fontSize: '0.95rem', fontWeight: 600,
                      background: '#ECEFF7', border: '1.5px solid #A8CAF5', borderRadius: '8px',
                      color: '#171B1E', minHeight: 'auto', height: '38px',
                    }}
                  />
                  <button onClick={saveName} style={{ background: '#005FAD', border: 'none', borderRadius: '8px', width: '38px', height: '38px', minHeight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
                    <Check size={16} color="#FFFFFF" strokeWidth={2.5} />
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F7F8FA', borderRadius: '10px', padding: '0.6rem 0.75rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 600, color: '#171B1E' }}>{displayName}</span>
                  <button onClick={() => { setDraftName(name); setEditingName(true); }} style={{ background: 'transparent', border: 'none', padding: '2px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    <Pencil size={14} color="#6E7681" strokeWidth={2} />
                  </button>
                </div>
              )}
            </div>

            {/* Renda mensal */}
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ margin: '0 0 0.35rem 0', fontSize: '0.72rem', fontWeight: 600, color: '#6E7681', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Renda Mensal
              </p>
              {editingSalary ? (
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                  <input
                    ref={salaryInputRef}
                    value={draftSalary}
                    onChange={e => setDraftSalary(e.target.value)}
                    onBlur={saveSalary}
                    onKeyDown={e => { if (e.key === 'Enter') saveSalary(); if (e.key === 'Escape') { setDraftSalary(salary > 0 ? String(salary) : ''); setEditingSalary(false); } }}
                    placeholder="0,00"
                    inputMode="decimal"
                    style={{
                      flex: 1, padding: '0.45rem 0.75rem', fontSize: '0.95rem', fontWeight: 600,
                      background: '#ECEFF7', border: '1.5px solid #A8CAF5', borderRadius: '8px',
                      color: '#171B1E', minHeight: 'auto', height: '38px',
                    }}
                  />
                  <button onClick={saveSalary} style={{ background: '#005FAD', border: 'none', borderRadius: '8px', width: '38px', height: '38px', minHeight: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', padding: 0 }}>
                    <Check size={16} color="#FFFFFF" strokeWidth={2.5} />
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#F7F8FA', borderRadius: '10px', padding: '0.6rem 0.75rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 600, color: salary > 0 ? '#171B1E' : '#A0A7B0' }}>
                    {salary > 0 ? fmt(salary) : 'Não informado'}
                  </span>
                  <button onClick={() => { setDraftSalary(salary > 0 ? String(salary) : ''); setEditingSalary(true); }} style={{ background: 'transparent', border: 'none', padding: '2px', minHeight: 'auto', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    <Pencil size={14} color="#6E7681" strokeWidth={2} />
                  </button>
                </div>
              )}
            </div>

            {/* Cards de info */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.625rem', marginTop: '0.25rem' }}>

              <div style={{ background: '#EEF4FF', borderRadius: '12px', padding: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.3rem' }}>
                  <Wallet size={14} color="#005FAD" strokeWidth={2} />
                  <span style={{ fontSize: '0.65rem', fontWeight: 600, color: '#005FAD', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Orçamento</span>
                </div>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: '#171B1E' }}>
                  {monthlyBudget > 0 ? fmt(monthlyBudget) : '—'}
                </span>
              </div>

              <div style={{ background: '#EEF4FF', borderRadius: '12px', padding: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.3rem' }}>
                  <CreditCard size={14} color="#005FAD" strokeWidth={2} />
                  <span style={{ fontSize: '0.65rem', fontWeight: 600, color: '#005FAD', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Limite Cartão</span>
                </div>
                <span style={{ fontSize: '1rem', fontWeight: 700, color: '#171B1E' }}>
                  {creditCardLimit > 0 ? fmt(creditCardLimit) : '—'}
                </span>
              </div>

              {comprometimento !== null && (
                <div style={{ background: comprometimento > 80 ? '#FFF1F0' : comprometimento > 60 ? '#FFF8E6' : '#EDFAF3', borderRadius: '12px', padding: '0.75rem', gridColumn: '1 / -1' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', marginBottom: '0.3rem' }}>
                    <DollarSign size={14} color={comprometimento > 80 ? '#C0392B' : comprometimento > 60 ? '#E67E22' : '#006C4C'} strokeWidth={2} />
                    <span style={{ fontSize: '0.65rem', fontWeight: 600, color: comprometimento > 80 ? '#C0392B' : comprometimento > 60 ? '#E67E22' : '#006C4C', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Taxa de Comprometimento
                    </span>
                  </div>
                  <span style={{ fontSize: '1rem', fontWeight: 700, color: '#171B1E' }}>
                    {comprometimento.toFixed(1)}% da renda
                  </span>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.7rem', color: '#6E7681' }}>
                    {comprometimento > 80 ? 'Orçamento muito alto em relação à renda' : comprometimento > 60 ? 'Atenção: orçamento elevado' : 'Orçamento saudável'}
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </>
  );
};
