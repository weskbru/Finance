# 🎨 TôLiso Design System - Quick Reference

Guia rápido de cores, componentes e padrões. Cole e use! 📋

---

## ⚡ Color Map - Conversões Rápidas

### Backgrounds (Fundo)
| Antigo | Novo | Variável | Onde Usar |
|--------|------|----------|-----------|
| `#131722` | `#F5F1E8` | `--color-base` | Fundo de páginas |
| `#1e2330` | `#FFFFFF` | `--color-white` | Cards, containers |
| - | `#F9FAFB` | `--color-background` | Alt backgrounds |

### Text (Texto)
| Antigo | Novo | Variável | Nivel |
|--------|------|----------|-------|
| `#FFFFFF` | `#1F2937` | `--color-text` | Primary ✓ |
| `#B0B8C1` | `#6B7280` | `--color-text-secondary` | Secondary |
| `#767E88` | `#9CA3AF` | `--color-text-muted` | Captions |

### Action Colors (Interação)
| Antigo | Novo | Variável | Uso |
|--------|------|----------|-----|
| `#3b82f6` | `#2563EB` | `--color-primary` | Buttons, icons |
| `#FFF3B0` | `#DBEAFE` | `--color-accent` | Hover, highlights |

### Status (Feedback)
| Novo | Variável | Uso |
|------|----------|-----|
| `#10B981` | `--color-success` | ✓ Success, positivo |
| `#F59E0B` | `--color-warning` | ⚠ Warning, cuidado |
| `#EF4444` | `--color-error` | ✕ Error, negativo |
| `#9CA3AF` | `--color-neutral` | ○ Disabled, neutral |

---

## 🧩 Component Copy-Paste Styles

### Button Primary
```jsx
<button style={{
  backgroundColor: 'var(--color-primary)',
  color: 'var(--color-white)',
  padding: '12px 16px',
  borderRadius: 'var(--radius-md)',
  border: 'none',
  fontSize: 'var(--font-size-base)',
  fontWeight: 'var(--font-weight-semibold)',
  cursor: 'pointer',
  minHeight: '48px'
}}>
  Botão
</button>
```

### Card Container
```jsx
<div style={{
  backgroundColor: 'var(--color-white)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-lg)',
  padding: 'var(--spacing-lg)',
  boxShadow: 'var(--shadow-sm)'
}}>
  Conteúdo
</div>
```

### Input / Form Element
```jsx
<input style={{
  width: '100%',
  padding: 'var(--spacing-md) var(--spacing-lg)',
  fontSize: 'var(--font-size-base)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'var(--color-white)',
  color: 'var(--color-text)',
  minHeight: '44px'
}}
placeholder="Digite..."
/>
```

### Text Heading
```jsx
<h2 style={{
  fontSize: 'var(--font-size-xl)',
  fontWeight: 'var(--font-weight-semibold)',
  color: 'var(--color-text)',
  marginBottom: 'var(--spacing-md)'
}}>
  Título
</h2>
```

### Alert / Notification
```jsx
<div style={{
  backgroundColor: '#ECFDF5',  // var(--bg-success)
  border: '1px solid var(--color-success)',
  borderRadius: 'var(--radius-md)',
  padding: 'var(--spacing-md)',
  color: '#065F46'
}}>
  ✓ Sucesso!
</div>
```

### Transaction Item
```jsx
<div style={{
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--spacing-md)',
  padding: 'var(--spacing-md)',
  backgroundColor: 'var(--color-white)',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--color-border)'
}}>
  <span style={{ fontSize: '20px' }}>☕</span>
  <div style={{ flex: 1 }}>
    <div style={{ color: 'var(--color-text)', fontWeight: '600' }}>Café</div>
    <div style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>14:30</div>
  </div>
  <div style={{ color: '#EF4444', fontWeight: '600' }}>-R$ 5,00</div>
</div>
```

### Summary Card
```jsx
<div style={{
  backgroundColor: 'var(--color-white)',
  borderRadius: 'var(--radius-lg)',
  padding: 'var(--spacing-lg)',
  border: '1px solid var(--color-border)',
  textAlign: 'center'
}}>
  <div style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>
    Saldo
  </div>
  <div style={{ 
    color: 'var(--color-primary)', 
    fontSize: '28px', 
    fontWeight: '700',
    margin: '8px 0'
  }}>
    R$ 1.234,56
  </div>
</div>
```

---

## 📐 Spacing Scale

| Tamanho | Pixels | Variável | Uso |
|---------|--------|----------|-----|
| xs | 4px | `--spacing-xs` | Micro gaps |
| sm | 8px | `--spacing-sm` | Small padding |
| md | 12px | `--spacing-md` | Default |
| lg | 16px | `--spacing-lg` | **Standard** |
| xl | 24px | `--spacing-xl` | Large sections |
| 2xl | 32px | `--spacing-2xl` | Major spacing |

---

## 🔲 Border Radius

| Rounds | Pixels | Variável | Uso |
|--------|--------|----------|-----|
| sm | 4px | `--radius-sm` | Minimal |
| md | 8px | `--radius-md` | Buttons, inputs |
| lg | 12px | `--radius-lg` | **Cards** |
| xl | 16px | `--radius-xl` | Large containers |
| full | 50% | `--radius-full` | Circles, FAB |

---

## 🌩️ Shadows

| Level | Valor | Variável | Uso |
|-------|-------|----------|-----|
| sm | `0 1px 2px rgba(0,0,0,0.05)` | `--shadow-sm` | Subtle |
| md | `0 1px 3px rgba(0,0,0,0.08)` | `--shadow-md` | **Default** |
| lg | `0 4px 12px rgba(0,0,0,0.12)` | `--shadow-lg` | Elevated |
| xl | `0 10px 30px rgba(0,0,0,0.15)` | `--shadow-xl` | Floating |

---

## 🔤 Typography

| Tamanho | Pixels | Variável | Uso |
|---------|--------|----------|-----|
| xs | 12px | `--font-size-xs` | Captions |
| sm | 14px | `--font-size-sm` | Secondary text |
| base | 16px | `--font-size-base` | **Body text** |
| lg | 18px | `--font-size-lg` | Larger text |
| xl | 20px | `--font-size-xl` | Headings |
| 2xl | 24px | `--font-size-2xl` | Big headings |
| 3xl | 32px | `--font-size-3xl` | Page titles |

### Font Weights
| Peso | Valor | Variável | Uso |
|------|-------|----------|-----|
| Normal | 400 | `--font-weight-normal` | Body |
| Medium | 500 | `--font-weight-medium` | Slightly bold |
| Semibold | 600 | `--font-weight-semibold` | Headings |
| Bold | 700 | `--font-weight-bold` | Emphasis |

---

## 🎬 Transitions

| Speed | Duração | Variável | Uso |
|-------|---------|----------|-----|
| Fast | 150ms | `--transition-fast` | Imediato |
| Base | 200ms | `--transition-base` | **Default** |
| Slow | 300ms | `--transition-slow` | Deliberado |

---

## 📱 Breakpoints

```
Mobile:  0 - 640px (padrão)
Tablet:  641px+
Desktop: 1025px+
```

**Pro tip**: Desenvolvemos mobile-first, então a maioria dos estilos são para mobile já!

---

## 🎯 Forma Certa de Usar

### ✅ BOM - Classes CSS
```jsx
<div className="card">
  <h3>Título</h3>
</div>

<button className="btn btn-primary">Salvar</button>
```

### ✅ BOM - CSS Variables
```jsx
<div style={{ backgroundColor: 'var(--color-white)' }}>
  Conteúdo
</div>
```

### ⚠️ EVITAR - Valores Hardcoded
```jsx
<div style={{ backgroundColor: '#FFFFFF', padding: '16px' }}>
  Melhor usar variáveis!
</div>
```

### ❌ ERRADO - Cores Antigas
```jsx
<div style={{ backgroundColor: '#1e2330', color: '#FFFFFF' }}>
  Desatualizado!
</div>
```

---

## 🔍 Buscar & Substituir No Código

### VS Code Find & Replace

**Encontrar cores antigas:**
```
#131722|#1e2330|#FFF3B0|#3b82f6
```

**Converter para variáveis:**
```
Procure: #1e2330
Substitua: var(--color-white)
```

---

## 💡 Dicas Práticas

1. **Sempre use `var(--)`** para cores, espaçamento, etc
2. **Mobile-first**: Estilos base para mobile, media queries para tablet+
3. **44-48px mínimo** para botões/inputs (toque confortável)
4. **Contrast check**: Use [WebAIM](https://webaim.org/resources/contrastchecker/)
5. **Hover states**: Adicione `:hover { boxShadow: var(--shadow-lg) }`

---

## 🚀 React Component Template

```tsx
interface Props {
  title: string;
  variant?: 'success' | 'warning' | 'error';
}

export const Alert: React.FC<Props> = ({ title, variant = 'success' }) => {
  const colors = {
    success: { bg: '#ECFDF5', border: 'var(--color-success)', text: '#065F46' },
    warning: { bg: '#FFFBEB', border: 'var(--color-warning)', text: '#92400E' },
    error: { bg: '#FEF2F2', border: 'var(--color-error)', text: '#7F1D1D' }
  };

  const color = colors[variant];

  return (
    <div style={{
      backgroundColor: color.bg,
      border: `1px solid ${color.border}`,
      borderRadius: 'var(--radius-md)',
      padding: 'var(--spacing-md)',
      color: color.text,
      fontSize: 'var(--font-size-sm)'
    }}>
      {title}
    </div>
  );
};
```

---

## 📋 Antes de Fazer Push (Checklist)

- [ ] Nenhuma cor hardcoded `#` exceto em variáveis
- [ ] Usando `var(--*)` em toda parte
- [ ] Testado em mobile (375px)
- [ ] Contraste acessível (AA+)
- [ ] Sem console errors
- [ ] Build bem-sucedido (`npm run build`)
- [ ] Synced com Capacitor (`npx cap sync`)

---

## 🆘 Problemas Comuns

| Problema | Solução |
|----------|---------|
| Cores estão velhas | Checar se `styles.modern.css` está importado |
| Texto muito fraco | Usar `--color-text` ao invés de gray claro |
| Botão não clica | Testar `minHeight: '48px'` e `cursor: 'pointer'` |
| Responsive quebrado | Checar media queries em `styles.modern.css` |
| Espaçamento irregular | Usar múltiplos de `--spacing-` (md, lg) |
| Hover effect fraco | Adicionar `--shadow-lg` no hover |

---

## 📞 Arquivo Referência Rápida

Salve este arquivo em favoritos para referência constante. Abra quando precisar:
- ✅ Escolher uma cor → [Veja aqui](#-color-map---conversões-rápidas)
- ✅ Copiar um componente → [Veja aqui](#-component-copy-paste-styles)
- ✅ Spacing certo → [Veja aqui](#-spacing-scale)
- ✅ Converter cor antiga → [Veja aqui](#-buscar--substituir-no-código)

---

## 🎯 Próximo Passo

Abra [COMPONENT_CHECKLIST.md](COMPONENT_CHECKLIST.md) para ver qual componente atualizar primeiro! 

ou

Abra [DESIGN_IMPLEMENTATION.md](DESIGN_IMPLEMENTATION.md) para ver exemplos completos com código.

---

> **TôLiso Design System**  
> Rápido. Limpo. Profissional. 🚀

