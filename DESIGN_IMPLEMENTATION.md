# 🎨 TôLiso Design System - Implementation Guide

Guia prático para implementar o design system moderno e minimalista do TôLiso.

---

## 📦 Como Usar o Design System

### 1. Importar CSS

```html
<!-- index.html -->
<link rel="stylesheet" href="/styles.modern.css">
```

Ou em React:
```typescript
import '/styles.modern.css';
```

---

## 🎨 Paleta de Cores - Guia de Uso

### Backgrounds
```
#F5F1E8  → Page backgrounds, main container
#FFFFFF  → Cards, modals, data containers
#F9FAFB  → Alternative backgrounds, subtle divisions
```

### Text
```
#1F2937  → Titles, body text, main content
#6B7280  → Secondary text, descriptions, metadata
#9CA3AF  → Captions, hints, disabled text
```

### Actions
```
#2563EB  → Buttons, links, icons, highlights
#DBEAFE  → Hover states, light backgrounds
```

### Status
```
#10B981  → Success, positive balance, completado
#F59E0B  → Warning, approaching limit
#EF4444  → Error, negative balance, transaction saída
#9CA3AF  → Neutral, disabled, offline
```

---

## 🔤 Tipografia - Exemplos de Código

### Título Principal
```jsx
<h1 style={{
  fontSize: var(--font-size-2xl),      // 28px
  fontWeight: var(--font-weight-bold), // 700
  color: var(--color-text),
  marginBottom: var(--spacing-lg)
}}>
  TôLiso
</h1>
```

### Heading de Seção
```jsx
<h2 style={{
  fontSize: var(--font-size-xl),              // 20px
  fontWeight: var(--font-weight-semibold),    // 600
  color: var(--color-text),
  marginBottom: var(--spacing-md)
}}>
  Despesas do Mês
</h2>
```

### Texto do Corpo
```jsx
<p style={{
  fontSize: var(--font-size-base),    // 16px
  fontWeight: var(--font-weight-normal), // 400
  lineHeight: '1.6',
  color: var(--color-text)
}}>
  Descrição ou informação secundária...
</p>
```

### Número Financeiro
```jsx
<span style={{
  fontSize: var(--font-size-xl),              // 20px ou maior
  fontWeight: var(--font-weight-bold),        // 700
  color: var(--color-primary),                // #2563EB
  fontFamily: 'monospace' // opcional para alinhamento
}}>
  R$ 1.234,56
</span>
```

### Small / Caption
```jsx
<small style={{
  fontSize: var(--font-size-xs),              // 12px
  fontWeight: var(--font-weight-normal),      // 400
  color: var(--color-text-muted),
  lineHeight: '1.4'
}}>
  Atualizado hoje às 14:30
</small>
```

---

## 🔘 Botões

### Primary Button
```jsx
<button className="btn-primary">
  Adicionar Transação
</button>

// Ou com estilos diretos:
<button style={{
  backgroundColor: var(--color-primary),        // #2563EB
  color: var(--color-white),
  padding: `${var(--spacing-md)} ${var(--spacing-lg)}`,
  borderRadius: var(--radius-md),               // 8px
  fontSize: var(--font-size-sm),
  fontWeight: var(--font-weight-semibold),
  border: 'none',
  cursor: 'pointer',
  minHeight: '48px'
}}>
  Salvar
</button>
```

### Secondary Button
```jsx
<button className="btn-secondary">
  Cancelar
</button>
```

### Tertiary Button (Link-style)
```jsx
<button className="btn-tertiary">
  Saiba Mais
</button>
```

---

## 📋 Cards

### Basic Card
```jsx
<div className="card">
  <h3>Título do Card</h3>
  <p>Conteúdo do card...</p>
</div>

// Ou com estilos:
<div style={{
  backgroundColor: var(--color-white),
  border: `1px solid var(--color-border)`,
  borderRadius: var(--radius-lg),         // 12px
  padding: var(--spacing-lg),             // 16px
  boxShadow: var(--shadow-sm),
  transition: 'all 200ms ease-out'
}}>
  Conteúdo
</div>
```

### Card com Hover
```jsx
<div className="card" 
  style={{
    ':hover': {
      boxShadow: var(--shadow-lg),
      borderColor: var(--color-accent)
    }
  }}>
  Clicável
</div>
```

---

## 📝 Form Inputs

```jsx
<div className="form-group">
  <label htmlFor="amount">Valor (R$)</label>
  <input 
    id="amount"
    type="number" 
    placeholder="0.00"
    style={{
      padding: var(--spacing-md),
      fontSize: var(--font-size-base),
      border: `1px solid var(--color-border)`,
      borderRadius: var(--radius-md),
      minHeight: '44px'
    }}
  />
</div>
```

### Input estilizado:
```css
input[type="text"],
input[type="number"],
textarea {
  width: 100%;
  padding: var(--spacing-md) var(--spacing-lg);
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  background-color: var(--color-white);
  color: var(--color-text);
  min-height: 44px;
}

input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px var(--color-accent); /* Anel de foco */
}
```

---

## 🗓️ Calendário

```jsx
<div className="calendar-container">
  <div className="calendar-header">
    <button className="calendar-nav-btn">←</button>
    <h2 className="calendar-month">Março 2026</h2>
    <button className="calendar-nav-btn">→</button>
  </div>

  <div className="calendar-grid">
    {/* Day headers: Dom, Seg, Ter... */}
    <div className="calendar-day-header">Dom</div>
    
    {/* Empty cells for offset */}
    <div></div>
    <div></div>

    {/* Day cells */}
    <div className="calendar-day-cell">1</div>
    <div className="calendar-day-cell has-transaction">2</div>
    <div className="calendar-day-cell is-today">11</div>
  </div>
</div>
```

---

## 💰 Transaction Item

```jsx
<div className="transaction-item">
  <div className="transaction-icon">☕</div>
  
  <div className="transaction-content">
    <div className="transaction-title">Café</div>
    <div className="transaction-date">10 Mar, 14:30</div>
  </div>
  
  <div className="transaction-amount negative">
    -R$ 12,50
  </div>
</div>
```

---

## 📊 Summary Card

```jsx
<div className="summary-card">
  <div className="summary-label">Saldo Disponível</div>
  <div className="summary-value">
    R$ 3.245,80
  </div>
  <div className="summary-subtitle">
    de R$ 5.000,00 disponíveis
  </div>
</div>
```

---

## 🎯 Floating Action Button

```jsx
<button className="fab" title="Adicionar Transação">
  +
</button>
```

```css
.fab {
  position: fixed;
  width: 56px;
  height: 56px;
  border-radius: var(--radius-full);
  background-color: var(--color-primary);
  color: var(--color-white);
  bottom: 20px;
  right: 20px;
  box-shadow: var(--shadow-lg);
}

.fab:hover {
  transform: scale(1.1);
  box-shadow: var(--shadow-xl);
}
```

---

## 🚨 Alertas

### Alert Success
```jsx
<div className="alert alert-success">
  <span className="alert-icon">✓</span>
  <div>Transação adicionada com sucesso!</div>
</div>
```

### Alert Warning
```jsx
<div className="alert alert-warning">
  <span className="alert-icon">⚠</span>
  <div>Você está próximo do seu limite de gastos.</div>
</div>
```

### Alert Error
```jsx
<div className="alert alert-error">
  <span className="alert-icon">✕</span>
  <div>Erro ao salvar a transação. Tente novamente.</div>
</div>
```

---

## 📐 Espaçamento

### Usando CSS Variables
```jsx
<div style={{ padding: var(--spacing-lg) }}>
  {/* 16px padding */}
</div>

<div style={{ marginBottom: var(--spacing-xl) }}>
  {/* 24px margin-bottom */}
</div>

<div style={{ gap: var(--spacing-md) }}>
  {/* 12px gap between flex items */}
</div>
```

### Escala de Espaçamento
```
xs:   4px
sm:   8px
md:   12px
lg:   16px (padrão)
xl:   24px (grandes containers)
2xl:  32px (seções)
```

---

## 🎨 Cores em React

### Using tailwindish pattern
```jsx
const TextColors = {
  primary: 'var(--color-text)',
  secondary: 'var(--color-text-secondary)',
  muted: 'var(--color-text-muted)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  error: 'var(--color-error)',
  primary_action: 'var(--color-primary)'
};

<h2 style={{ color: TextColors.primary }}>
  Título
</h2>
```

---

## 🔲 Border Radius

```
sm:   4px   (minimal rounding)
md:   8px   (buttons, inputs)
lg:   12px  (cards, modals)
xl:   16px  (large containers)
full: 50%   (circles, FAB)
```

---

## 🌩️ Shadows

```
sm:  0 1px 2px rgba(0, 0, 0, 0.05)
md:  0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.02)
lg:  0 4px 12px rgba(0, 0, 0, 0.12)
xl:  0 10px 30px rgba(0, 0, 0, 0.15)
```

### Usar em componentes
```jsx
<div style={{
  boxShadow: var(--shadow-md),
  ':hover': {
    boxShadow: var(--shadow-lg)
  }
}}>
  Conteúdo com shadow
</div>
```

---

## ⏱️ Transições

```
fast: 150ms ease-out
base: 200ms ease-out (padrão)
slow: 300ms ease-out
```

```jsx
<div style={{
  transition: `all var(--transition-base)`,
  ':hover': {
    transform: 'translateY(-2px)'
  }
}}>
  Efeito suave
</div>
```

---

## 📱 Responsive Design

### Mobile-First
```css
/* Base styles (mobile) */
.dashboard-grid {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-lg);
}

/* Tablet and up */
@media (min-width: 641px) {
  .dashboard-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
  }
}
```

### Breakpoints
```
Mobile:  0 - 640px
Tablet:  641px - 1024px
Desktop: 1025px+
```

---

## 🔗 Componentes React Exemplo

### Button Component
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}

export const Button = ({ variant = 'primary', disabled, onClick, children }: ButtonProps) => {
  const baseClass = 'btn';
  const variantClass = `btn-${variant}`;
  
  return (
    <button 
      className={`${baseClass} ${variantClass}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
```

### Card Component
```typescript
interface CardProps {
  title?: string;
  children: React.ReactNode;
}

export const Card = ({ title, children }: CardProps) => {
  return (
    <div className="card">
      {title && <h3>{title}</h3>}
      {children}
    </div>
  );
};
```

### Transaction Item Component
```typescript
interface Transaction {
  icon: string;
  title: string;
  date: string;
  amount: number;
  isIncome?: boolean;
}

export const TransactionItem = ({ icon, title, date, amount, isIncome }: Transaction) => {
  return (
    <div className="transaction-item">
      <div className="transaction-icon">{icon}</div>
      <div className="transaction-content">
        <div className="transaction-title">{title}</div>
        <div className="transaction-date">{date}</div>
      </div>
      <div className={`transaction-amount ${!isIncome ? 'negative' : ''}`}>
        {isIncome ? '+' : '-'}R$ {Math.abs(amount).toFixed(2)}
      </div>
    </div>
  );
};
```

---

## ✅ Checklist de Implementação

- [ ] CSS moderno (styles.modern.css) importado
- [ ] Cores atualizadas em todos os componentes
- [ ] Tipografia implementada (Inter/sistema fallback)
- [ ] Card components redesenhados
- [ ] Botões atualizados (primary, secondary, tertiary)
- [ ] Form inputs estilizados
- [ ] Calendar redesenhado
- [ ] Transaction list com novo estilo
- [ ] Summary cards atualizados
- [ ] FAB implementado
- [ ] Alertas estilizados
- [ ] Responsivo mobile testado
- [ ] Dark mode opcional
- [ ] Transições suaves

---

## 🚀 Próximos Passos

1. **Integrar CSS** → Atualizar index.html com styles.modern.css
2. **Atualizar componentes** → Aplicar classes CSS aos componentes React
3. **Testar responsividade** → Verificar em 320px, 375px, 414px
4. **Ajustar spacing** → Fine-tune baseado em feedback
5. **Otimizar cores** → Verificar contraste (WCAG AA/AAA)
6. **Documentar mudanças** → Atualizar README e guias

---

> **TôLiso Modern Design System**  
> Minimalista. Acessível. Moderno.  
> Buildado para converter usuários em hábitos saudáveis de gastos.

---

## 📖 Referências

- [Inter Font Family](https://rsms.me/inter/) - Modern sans-serif
- [WCAG Contrast Checker](https://webaim.org/resources/contrastchecker/) - Acessibilidade
- [Material Design 3](https://m3.material.io/) - Inspiração moderna
- [Tailwind CSS](https://tailwindcss.com/) - Sistema de design referência

