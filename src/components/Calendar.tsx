import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from './icons';
import type { Transaction } from '../data/types';

interface CalendarProps {
  transactions: Transaction[];
  onSelectDay: (day: number, month: number, year: number) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ transactions, onSelectDay }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  const daysWithTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        const tDate = new Date(t.date);
        return tDate.getMonth() === selectedMonth && tDate.getFullYear() === selectedYear;
      })
      .map(t => new Date(t.date).getDate());
  }, [transactions, selectedMonth, selectedYear]);

  const monthDays = useMemo(() => {
    const firstDay = new Date(selectedYear, selectedMonth, 1);
    const lastDay = new Date(selectedYear, selectedMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());

    const days: (number | null)[] = [];
    const current = new Date(startDate);

    while (current <= lastDay || days.length % 7 !== 0) {
      days.push(current.getMonth() === selectedMonth ? current.getDate() : null);
      current.setDate(current.getDate() + 1);
    }
    return days;
  }, [selectedMonth, selectedYear]);

  const handlePrevMonth = () => {
    if (selectedMonth === 0) { setSelectedMonth(11); setSelectedYear(y => y - 1); }
    else setSelectedMonth(m => m - 1);
  };

  const handleNextMonth = () => {
    if (selectedMonth === 11) { setSelectedMonth(0); setSelectedYear(y => y + 1); }
    else setSelectedMonth(m => m + 1);
  };

  const handleToday = () => {
    const today = new Date();
    setSelectedMonth(today.getMonth());
    setSelectedYear(today.getFullYear());
  };

  const monthName = new Date(selectedYear, selectedMonth).toLocaleString('pt-BR', {
    month: 'long', year: 'numeric',
  });

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];

  const getTransactionsForDay = (day: number) =>
    transactions.filter(t => {
      const d = new Date(t.date);
      return d.getDate() === day && d.getMonth() === selectedMonth && d.getFullYear() === selectedYear;
    });

  const navBtnStyle: React.CSSProperties = {
    background: '#D3E4FF',
    color: '#005FAD',
    border: '1.5px solid #A8CAF5',
    borderRadius: '8px',
    width: '36px',
    height: '36px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.15s ease',
    flexShrink: 0,
    padding: 0,
    minHeight: 'auto',
  };

  return (
    <div style={{ padding: 0, width: '100%' }}>

      {/* HEADER — mês + navegação */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '0.5rem' }}>
        <button
          onClick={handlePrevMonth}
          aria-label="Mês anterior"
          style={navBtnStyle}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#D3E4FF'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#D3E4FF'; }}
        >
          <ChevronLeft size={18} strokeWidth={2.5} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flex: 1, justifyContent: 'center' }}>
          <CalendarIcon size={16} color="#6E7681" strokeWidth={2} />
          <h3 style={{ margin: 0, fontSize: 'clamp(0.9rem, 4vw, 1.05rem)', fontWeight: 700, textTransform: 'capitalize', color: '#171B1E' }}>
            {monthName}
          </h3>
        </div>

        <button
          onClick={handleNextMonth}
          aria-label="Próximo mês"
          style={navBtnStyle}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#D3E4FF'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#D3E4FF'; }}
        >
          <ChevronRight size={18} strokeWidth={2.5} />
        </button>
      </div>

      {/* BOTÃO HOJE */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <button
          onClick={handleToday}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            background: '#DAFAEE',
            color: '#006C4C',
            border: '1.5px solid #89F8C7',
            borderRadius: '8px',
            padding: '0.4rem 1rem',
            cursor: 'pointer',
            fontSize: '0.8rem',
            fontWeight: 600,
            minHeight: '36px',
            transition: 'all 0.15s ease',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#C2F2D6'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#DAFAEE'; }}
        >
          <CalendarIcon size={14} strokeWidth={2} />
          Hoje
        </button>
      </div>

      {/* GRID CALENDÁRIO */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '0.25rem', width: '100%' }}>

        {/* CABEÇALHO */}
        {weekDays.map(day => (
          <div key={day} style={{
            textAlign: 'center',
            fontSize: 'clamp(0.58rem, 2vw, 0.7rem)',
            fontWeight: 600,
            color: '#6E7681',
            padding: 'clamp(0.2rem, 1vw, 0.4rem)',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
          }}>
            {day}
          </div>
        ))}

        {/* DIAS */}
        {monthDays.map((day, i) => {
          const hasTx = day !== null && daysWithTransactions.includes(day);
          const dayTxs = day ? getTransactionsForDay(day) : [];
          const isToday =
            day !== null &&
            day === new Date().getDate() &&
            selectedMonth === new Date().getMonth() &&
            selectedYear === new Date().getFullYear();

          let bg = 'transparent';
          let border = '1px solid transparent';
          let color = '#42474B';

          if (hasTx)       { bg = '#D3E4FF'; border = '2px solid #005FAD'; color = '#005FAD'; }
          else if (isToday) { bg = '#DAFAEE'; border = '2px solid #006C4C'; color = '#006C4C'; }
          else if (day)     { border = '1px solid #DDE3EA'; color = '#171B1E'; }

          return (
            <div
              key={i}
              onClick={() => day && onSelectDay(day, selectedMonth, selectedYear)}
              style={{
                padding: 'clamp(0.3rem, 1.5vw, 0.6rem)',
                borderRadius: '8px',
                textAlign: 'center',
                aspectRatio: '1',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '2px',
                cursor: day ? 'pointer' : 'default',
                background: bg,
                border,
                transition: 'all 0.15s ease',
                userSelect: 'none',
                WebkitUserSelect: 'none',
              }}
              onMouseEnter={e => {
                if (day) {
                  (e.currentTarget as HTMLElement).style.background = hasTx ? '#D3E4FF' : isToday ? '#C2F2D6' : '#ECEFF7';
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)';
                }
              }}
              onMouseLeave={e => {
                if (day) {
                  (e.currentTarget as HTMLElement).style.background = bg;
                  (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                }
              }}
            >
              {day && (
                <>
                  <span style={{ fontSize: 'clamp(0.62rem, 2.5vw, 0.9rem)', fontWeight: 700, color, lineHeight: 1 }}>
                    {day}
                  </span>
                  {hasTx && (
                    <span style={{ fontSize: 'clamp(0.42rem, 1.5vw, 0.58rem)', color: '#005FAD', fontWeight: 600, lineHeight: 1 }}>
                      {dayTxs.length}
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>

      {/* LEGENDA */}
      <div style={{
        marginTop: '1rem', paddingTop: '0.75rem',
        borderTop: '1px solid #DDE3EA',
        display: 'flex', justifyContent: 'center',
        gap: '1.25rem', flexWrap: 'wrap',
        fontSize: '0.72rem', color: '#6E7681',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <div style={{ width: '11px', height: '11px', borderRadius: '3px', background: '#DAFAEE', border: '2px solid #006C4C' }} />
          <span>Hoje</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
          <div style={{ width: '11px', height: '11px', borderRadius: '3px', background: '#D3E4FF', border: '2px solid #005FAD' }} />
          <span>Com despesas</span>
        </div>
      </div>
    </div>
  );
};
