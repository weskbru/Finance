# 📋 TôLiso - Design System Implementation Checklist

Seu roadmap para integrar o design system moderno em todos os componentes.

---

## 🎯 Visão Geral do Projeto

O TôLiso passou por uma transformação visual:
- ❌ **Phase 1 (Antigo)**: Dark mode, cores azuis/amarelas vibrantes
- ✅ **Phase 2 (Atual)**: Light mode minimalista, verde/azul profissional

**Objetivo**: Integrar os estilos modernos em todos os componentes React existentes.

---

## 📊 Status de Implementação

| Componente | Status | Afetado | Prioridade |
|-----------|--------|--------|-----------|
| **App.tsx** | ⏳ Pendente | Header, layout geral | 🔴 Alta |
| **Calendar.tsx** | ⏳ Pendente | Cores, card design | 🔴 Alta |
| **DayTransactionModal.tsx** | ⏳ Pendente | Modal, form inputs | 🔴 Alta |
| **MonthlyReport.tsx** | ⏳ Pendente | Cards, tabelas | 🔴 Alta |
| **Summary.tsx** | ⏳ Pendente | Cards, numbers | 🔴 Alta |
| **TransactionList.tsx** | ⏳ Pendente | List items, colors | 🟡 Alta |
| **ExpenseForm.tsx** | ⏳ Pendente | Inputs, buttons | 🟡 Média |
| **CreditCardTracker.tsx** | ⏳ Pendente | Card component | 🟡 Média |
| **RecurringExpenses.tsx** | ⏳ Pendente | List, cards | 🟡 Média |
| **VariableRecurringExpenses.tsx** | ⏳ Pendente | List, cards | 🟡 Média |
| **HistoryManager.tsx** | ⏳ Pendente | Navigation, cards | 🟡 Média |
| **index.css** | ✅ Criado | Global styles | ✅ Completo |
| **styles.modern.css** | ✅ Criado | Design tokens | ✅ Completo |

---

## 🔧 Tarefas Imediatas

### ✅ Prerequisitos (CONCLUÍDO)
- [x] Criar DESIGN_SYSTEM.md com especificações
- [x] Criar styles.modern.css com implementação
- [x] Criar COLOR_PALETTE.md com cores
- [x] Criar DESIGN_IMPLEMENTATION.md com exemplos

### ⏳ Próximas Etapas (SEU TURNO)

#### 1️⃣ Integrar CSS no Project
- [ ] Adicionar `<link rel="stylesheet" href="/styles.modern.css">` em `index.html`
- [ ] **OU** importar em App.tsx: `import '/styles.modern.css';`
- [ ] Remover/comentar antigos estilos conflitantes de `index.css`
- [ ] Build com `npm run build` e testar em `npm run dev`

#### 2️⃣ Atualizar Header (App.tsx)
```tsx
// ANTES (dark mode)
<header style={{ background: '#131722', color: 'white' }}>
  💰 TôLiso
</header>

// DEPOIS (modern light)
<header style={{ 
  background: 'var(--color-base)', 
  color: 'var(--color-text)',
  borderBottom: '1px solid var(--color-border)'
}}>
  💰 TôLiso
</header>
```
- [ ] Atualizar cores do header
- [ ] Atualizar sombras e borders
- [ ] Testar no navegador

#### 3️⃣ Atualizar Calendar.tsx
```tsx
// Cor de dias com transações
<div style={{
  backgroundColor: 'var(--color-accent)', // de #FFF3B0 para #DBEAFE
  borderColor: 'var(--color-primary)'
}}>
```
- [ ] Mudar `#FFF3B0` para `#DBEAFE`
- [ ] Atualizar cores de texto
- [ ] Testar responsividade
- [ ] Verificar touch targets (44-48px)

#### 4️⃣ Atualizar DayTransactionModal.tsx
- [ ] Estilos do modal (background, sombra)
- [ ] Inputs de formulário (cores, borders)
- [ ] Botões (primary, secondary)
- [ ] Validação visual

#### 5️⃣ Atualizar MonthlyReport.tsx
- [ ] Cards de categoria
- [ ] Cores de status (green/amber/red)
- [ ] Tabelas e números
- [ ] Botão de PDF export

#### 6️⃣ Atualizar Summary.tsx
- [ ] Cards de resumo
- [ ] Números e valores
- [ ] Cores de status
- [ ] Alertas

#### 7️⃣ Atualizar TransactionList.tsx
- [ ] Items de transação
- [ ] Cores por tipo (income/expense)
- [ ] Icons e espaçamento
- [ ] Hover effects

---

## 🎨 Conversões de Cor - Quick Reference

Use este guia para converter cores rápido:

### **Backgrounds**
```
#131722 (dark bg escuro) → #F5F1E8 (papel claro)
#1e2330 (dark cards)     → #FFFFFF (white cards)
```

### **Text**
```
#FFFFFF (white text)     → #1F2937 (dark text)
#B0B8C1 (light gray)     → #6B7280 (medium gray - secondary)
```

### **Primary Actions**
```
#3b82f6 (blue vibrante)  → #2563EB (blue profissional) [MESMA FUNÇÃO, SÓ MAIS ESCURA]
#FFF3B0 (amarelo vivo)   → #DBEAFE (light blue soft) [HOVER/ACCENT]
```

### **Status**
```
#22c55e (green vivo)     → #10B981 (green profissional) [SUCCESS]
(novo)                   → #F59E0B (amber) [WARNING]
(novo)                   → #EF4444 (red) [ERROR]
```

---

## 📝 Template para Atualizar Componentes

```tsx
// ANTES
const MyComponent = () => {
  return (
    <div style={{ 
      background: '#1e2330',
      color: '#FFFFFF',
      padding: '16px'
    }}>
      Conteúdo
    </div>
  );
};

// DEPOIS (Opção 1: Usar CSS classes)
const MyComponent = () => {
  return (
    <div className="card">
      Conteúdo
    </div>
  );
};

// DEPOIS (Opção 2: Usar CSS variables)
const MyComponent = () => {
  return (
    <div style={{ 
      background: 'var(--color-white)',
      color: 'var(--color-text)',
      padding: 'var(--spacing-lg)',
      border: `1px solid var(--color-border)`,
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-sm)'
    }}>
      Conteúdo
    </div>
  );
};
```

---

## 🧪 Testes para Cada Atualização

Depois de atualizar um componente:

- [ ] **Visual**: Parece bem visualmente? Cores corretas?
- [ ] **Mobile**: Responsivo em 320px, 375px, 414px?
- [ ] **Touch**: Botões/inputs com 44-48px mínimo?
- [ ] **Acessibilidade**: Contraste OK? Teclado funciona?
- [ ] **Dark mode**: Se implementar, fica ok em dark?
- [ ] **Performance**: Sem regressions? Build size igual?

---

## 🚀 Implementação Rápida (30 minutos)

Se quiser fazer rápido:

1. **Copiar todas as variáveis CSS** de `styles.modern.css` para `index.css`
2. **Adicionar `className` em vez de `style` inline** quando possível
3. **Testar color map**: 
   - Procurar `#131722`, substituir por `var(--color-base)` ou `#F5F1E8`
   - Procurar `#FFFFFF`, manter `#FFFFFF`
   - Procurar `#3b82f6`, substituir por `var(--color-primary)`
   - Procurar `#FFF3B0`, substituir por `var(--color-accent)`

**Comando PowerShell para buscar cores antigas**:
```powershell
Get-ChildItem -Recurse -Filter "*.tsx" | Select-String -Pattern "#[0-9A-F]{6}" | Group-Object Path | Select-Object Name, Count
```

---

## 📱 Componentes Priority

### 🔴 Fase 1 (Crítica) - Fazer HOJE
1. App.tsx - Header e layout
2. Calendar.tsx - Cores de dias
3. DayTransactionModal.tsx - Form e buttons
4. MonthlyReport.tsx - Cards e números

### 🟡 Fase 2 (Alta) - Fazer ESTA SEMANA
1. Summary.tsx - Cards de resumo
2. TransactionList.tsx - Items
3. index.css - Sincronizar globals

### 🟢 Fase 3 (Média) - Fazer NÃO URGENTE
1. CreditCardTracker.tsx
2. RecurringExpenses.tsx
3. VariableRecurringExpenses.tsx
4. HistoryManager.tsx
5. ExpenseForm.tsx (se separado do modal)

---

## 🔗 Recursos

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Specs técnicas
- [DESIGN_IMPLEMENTATION.md](DESIGN_IMPLEMENTATION.md) - Exemplos de código
- [COLOR_PALETTE.md](COLOR_PALETTE.md) - Cores e contextos
- [styles.modern.css](styles.modern.css) - CSS pronto para copiar

---

## ✅ Validação Final

Após completar Fase 1:

- [ ] `npm run dev` - funciona sem erros
- [ ] `npm run build` - build bem-sucedido
- [ ] Navegador: app carrega com cores novas
- [ ] Mobile (DevTools): respons em 375px
- [ ] `npx cap sync` - nenhum erro

Após completar Fase 2:

- [ ] Todos os componentes com novas cores
- [ ] Nenhuma cor antiga `#131722`, `#FFF3B0` visível
- [ ] Contraste testado (WCAG AA+)
- [ ] `npx cap build:android` sem warnings

Após completar Fase 3:

- [ ] App 100% moderno
- [ ] Pronto para publicar
- [ ] Documentação atualizada

---

## 📞 Dúvidas Comuns

### P: Devo usar classes CSS ou inline styles?
**R**: Prefira classes! Mais limpo e reutilizável:
```tsx
// ✅ Bom
<div className="card">
<button className="btn btn-primary">

// ⚠️ Aceitável
<div style={{ padding: 'var(--spacing-lg)' }}>

// ❌ Evitar
<div style={{ padding: '16px', background: '#FFFFFF' }}>
```

### P: Como aplicar sem quebrar componentes existentes?
**R**: Incremental:
1. Importar `styles.modern.css` junto com `index.css`
2. CSS novo não "quebra" antigos, só sobrescreve
3. Atualizar componente por componente
4. Versão antiga fica "hidden" atrás do novo

### P: E se clicar o design estiver diferente?
**R**: Documentar e voltar aqui. Design system é vivo, pode evoluir.

### P: Quanto tempo leva?
**R**: 
- Fase 1 (Cards/Calendar): 30-45 minutos
- Fase 2 (Resto): 1-2 horas
- Fase 3 (Polish): 30 minutos

---

## 📊 Progress Tracker

```
Semana de ___/___

[ ] Seg - Integrar CSS + App.tsx header
[ ] Ter - Calendar.tsx + Modal
[ ] Qua - MonthlyReport.tsx + Summary.tsx
[ ] Qui - TransactionList.tsx + CreditCard.tsx
[ ] Sex - Polish + testes

Notas:
______________________________
______________________________
```

---

> **Próximo passo**: Abra [DESIGN_IMPLEMENTATION.md](DESIGN_IMPLEMENTATION.md) com exemplos prontos para copiar.

