import React from 'react';
import { DollarSign, Calendar, Plus, Banknote, BarChart2 } from './icons';

export type Tab = 'home' | 'calendar' | 'transactions' | 'report';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
  onAdd: () => void;
}

const LEFT_TABS  = [
  { id: 'home'         as Tab, Icon: DollarSign, label: 'Resumo'     },
  { id: 'calendar'     as Tab, Icon: Calendar,   label: 'Calendário' },
];
const RIGHT_TABS = [
  { id: 'transactions' as Tab, Icon: Banknote,   label: 'Gastos'     },
  { id: 'report'       as Tab, Icon: BarChart2,  label: 'Relatório'  },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange, onAdd }) => {
  const NavItem: React.FC<{ id: Tab; Icon: React.FC<any>; label: string }> = ({ id, Icon, label }) => {
    const active = activeTab === id;
    return (
      <button
        onClick={() => onTabChange(id)}
        style={{
          flex: 1,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          gap: '3px',
          background: 'transparent', border: 'none',
          padding: '0.3rem 0.25rem', minHeight: 'auto',
          cursor: 'pointer', transition: 'opacity 0.15s ease',
        }}
        aria-label={label}
      >
        <div style={{
          width: '48px', height: '28px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: '14px',
          background: active ? '#D3E4FF' : 'transparent',
          transition: 'background 0.2s ease',
        }}>
          <Icon size={22} color={active ? '#005FAD' : '#6E7681'} strokeWidth={active ? 2.5 : 2} />
        </div>
        <span style={{
          fontSize: '0.6rem', fontWeight: active ? 700 : 500,
          color: active ? '#005FAD' : '#6E7681',
          letterSpacing: '0.01em', lineHeight: 1,
        }}>
          {label}
        </span>
      </button>
    );
  };

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: 0, right: 0,
      background: '#FFFFFF',
      borderTop: '1px solid #C3C7CF',
      boxShadow: '0 -2px 20px rgba(0,0,0,0.07)',
      display: 'flex', alignItems: 'center',
      padding: '0.4rem 0.25rem',
      paddingBottom: 'calc(0.4rem + env(safe-area-inset-bottom))',
      zIndex: 50,
      minHeight: '64px',
    }}>

      {LEFT_TABS.map(t => <NavItem key={t.id} {...t} />)}

      {/* Centro — botão principal */}
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <button
          onClick={onAdd}
          aria-label="Adicionar despesa"
          style={{
            width: '52px', height: '52px', borderRadius: '18px',
            background: 'linear-gradient(135deg, #005FAD 0%, #006C4C 100%)',
            border: 'none', color: '#FFFFFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', minHeight: 'auto',
            boxShadow: '0 4px 16px rgba(0,95,173,0.35)',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            marginBottom: '6px',
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1.08)';
            (e.currentTarget as HTMLElement).style.boxShadow = '0 6px 22px rgba(0,95,173,0.45)';
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
            (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 16px rgba(0,95,173,0.35)';
          }}
        >
          <Plus size={28} color="#FFFFFF" strokeWidth={2.5} />
        </button>
      </div>

      {RIGHT_TABS.map(t => <NavItem key={t.id} {...t} />)}

    </nav>
  );
};
