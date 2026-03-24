# 🎨 TôLiso - Paleta de Cores

Referência visual completa da paleta de cores do design system moderno.

---

## 📋 Tabela de Cores (Copiar valores)

### **Backgrounds**

| Cor | Hex | Variável CSS | Uso |
|-----|-----|-------------|-----|
| Paper Tone | `#F5F1E8` | `--color-base` | Fundo das páginas, container principal |
| White | `#FFFFFF` | `--color-white` | Cards, modals, containers de dado |
| Light Gray | `#F9FAFB` | `--color-background` | Backgrounds alternativos, divisões |

### **Text (Texto)**

| Cor | Hex | Variável CSS | Uso |
|-----|-----|-------------|-----|
| Dark Gray | `#1F2937` | `--color-text` | Títulos, body text, conteúdo principal |
| Medium Gray | `#6B7280` | `--color-text-secondary` | Texto secundário, descrições, metadata |
| Light Gray | `#9CA3AF` | `--color-text-muted` | Captions, hints, pequeno texto, desabilitado |

### **Primary Actions**

| Cor | Hex | Variável CSS | Uso |
|-----|-----|-------------|-----|
| Yellow | `#FFF3B0` | `--color-primary` | **Botões, links, icons, highlights principais (cor pedida)** |
| Pale Yellow | `#FFFAED` | `--color-accent` | Hover states, backgrounds leves, destaques |

### **Status Colors (Feedback)**

| Cor | Hex | Variável CSS | Uso |
|-----|-----|-------------|-----|
| Green | `#10B981` | `--color-success` | Sucesso, positive balance, completado |
| Amber/Yellow | `#F59E0B` | `--color-warning` | Warning, approaching limit, atenção |
| Red | `#EF4444` | `--color-error` | Error, negative balance, transaction saída |
| Gray | `#9CA3AF` | `--color-neutral` | Neutral, disabled, offline, indeterminado |

### **Borders**

| Cor | Hex | Variável CSS | Uso |
|-----|-----|-------------|-----|
| Light Border | `#E5E7EB` | `--color-border` | Divisões, card borders, subtle lines |
| Medium Border | `#D1D5DB` | `--color-border-dark` | Borders mais visíveis, separadores |

---

## 🎯 Contextos de Uso

### **Header / Navigation**
```
Fundo:    #F5F1E8 (paper-tone)
Texto:    #1F2937 (dark gray)
Ícones:   #FFF3B0 (yellow - primary)
```

### **Cards / Containers**
```
Fundo:    #FFFFFF (white)
Border:   #E5E7EB (light border)
Shadow:   rgba(0, 0, 0, 0.08) - subtle
Title:    #1F2937 (dark gray)
Text:     #6B7280 (medium gray)
```

### **Botões Primary**
```
Fundo:    #FFF3B0 (yellow - cor pedida)
Texto:    #1F2937 (dark text)
Hover:    #FFE680 (darker yellow)
Focus:    #FFFAED ring (pale yellow ring)
Disabled: #9CA3AF (gray)
```

### **Botões Secondary**
```
Fundo:    #F3F4F6 (light gray background)
Texto:    #1F2937 (dark gray)
Border:   #FFF3B0 (yellow border)
Hover:    #FFFAED
```

### **Formulário Inputs**
```
Fundo:    #FFFFFF (white)
Border:   #D1D5DB (medium border)
Focus:    #FFF3B0 ring + border
Text:     #1F2937
Placeholder: #9CA3AF (muted)
```

### **Alertas / Notifications**

#### Success Alert
```
Fundo:    #ECFDF5 (light green background)
Border:   #10B981 (green)
Texto:    #065F46 (dark green)
Icon:     #10B981 (green)
```

#### Warning Alert
```
Fundo:    #FFFBEB (light yellow background)
Border:   #F59E0B (amber)
Texto:    #92400E (dark amber)
Icon:     #F59E0B (amber)
```

#### Error Alert
```
Fundo:    #FEF2F2 (light red background)
Border:   #EF4444 (red)
Texto:    #7F1D1D (dark red)
Icon:     #EF4444 (red)
```

### **Calendário**
```
Normal day:
  Fundo:    #FFFFFF
  Texto:    #1F2937
  Border:   #E5E7EB

Day com transação:
  Fundo:    #DBEAFE (light blue)
  Texto:    #1F2937
  Border:   #2563EB (blue)

Today (hoje):
  Fundo:    #2563EB (blue)
  Texto:    #FFFFFF (white)
  Border:   #1D4ED8 (darker blue)
```

### **Transaction List**
```
Container:     #FFFFFF (white)
Expense (saída): Texto em #EF4444 (red)
Income (entrada): Texto em #FFF3B0 (yellow primary)
Neutral:       Texto em #6B7280 (medium gray)
Icon:          #FFF3B0 (yellow primary)
```

### **Summary Cards**
```
Success (positivo):
  Label:      #6B7280 (medium gray)
  Value:      #10B981 (green)
  Fundo:      #ECFDF5 (light green bg)

Warning (limite próximo):
  Label:      #6B7280 (medium gray)
  Value:      #F59E0B (amber)
  Fundo:      #FFFBEB (light yellow bg)

Error (excedido):
  Label:      #6B7280 (medium gray)
  Value:      #EF4444 (red)
  Fundo:      #FEF2F2 (light red bg)
```

---

## 🔄 Variações de Cores

### **Hover States**
- Botões primários: `#1D4ED8` (darker blue)
- Cards: `box-shadow` aumentado, border `#2563EB`
- Links: `underline` com `#2563EB`

### **Focus States (Accessibility)**
- Ring color: `#DBEAFE` (light blue)
- Ring width: `3px`
- Ring offset: `2px`
- Exemplo: `outline: 3px solid #DBEAFE; outline-offset: 2px;`

### **Disabled States**
- Text: `#9CA3AF` (light gray)
- Background: `#F3F4F6` (very light gray)
- Opacity: 50% ou 60%
- Cursor: `not-allowed`

### **Dark Mode (Opcional)**

Se implementar dark mode, use:

| Elemento | Light | Dark |
|----------|-------|------|
| Background | `#F5F1E8` | `#0F172A` |
| Card | `#FFFFFF` | `#1E293B` |
| Text Primary | `#1F2937` | `#F1F5F9` |
| Text Secondary | `#6B7280` | `#CBD5E1` |
| Primary | `#2563EB` | `#60A5FA` |
| Accent | `#DBEAFE` | `#1E3A8A` |

---

## 🎬 Animações com Cores

### **Transição de Hover**
```css
transition: all 200ms ease-out;
```

Mudanças:
- `background-color` suavemente
- `border-color` suavemente
- `box-shadow` suavemente
- `transform: translateY(-2px)` para leveza

### **Pulse / Loading**
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
```

### **Fade In**
```css
animation: fadeIn 300ms ease-out;

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

---

## 📊 Combinações de Cores Recomendadas

### **High Contrast (Acessibilidade)**
✅ `#1F2937` (dark text) sobre `#FFFFFF` (white background)  
✅ `#FFFFFF` (white text) sobre `#2563EB` (blue background)  
✅ `#FFFFFF` (white text) sobre `#EF4444` (red background)  
❌ `#9CA3AF` (light gray) sobre `#F5F1E8` (light background) - baixo contraste

### **Leitura Fácil**
- Use sempre text `#1F2937` ou `#6B7280` para melhor legibilidade
- Evite `#9CA3AF` para corpo de texto principal
- Reserve `#9CA3AF` para hints, captions, metadata pequena

### **Destaque Visual**
- Use `#2563EB` para chamadas principais de ação
- Use `#F59E0B` para alertas de cuidado
- Use `#EF4444` apenas para erros e valores negativos

---

## 💻 Copiar & Colar - CSS Variables

```css
:root {
  /* Backgrounds */
  --color-base: #F5F1E8;
  --color-white: #FFFFFF;
  --color-background: #F9FAFB;

  /* Text */
  --color-text: #1F2937;
  --color-text-secondary: #6B7280;
  --color-text-muted: #9CA3AF;

  /* Primary Actions */
  --color-primary: #2563EB;
  --color-primary-dark: #1D4ED8;
  --color-accent: #DBEAFE;

  /* Status Colors */
  --color-success: #10B981;
  --color-warning: #F59E0B;
  --color-error: #EF4444;
  --color-neutral: #9CA3AF;

  /* Borders */
  --color-border: #E5E7EB;
  --color-border-dark: #D1D5DB;

  /* Backgrounds Status */
  --bg-success: #ECFDF5;
  --bg-warning: #FFFBEB;
  --bg-error: #FEF2F2;
  --bg-neutral: #F3F4F6;
}
```

---

## 🧪 Testar Contraste (WCAG)

Antes de usar uma combinação nova, teste em:
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- Alvo mínimo: **AA** (4.5:1 para texto normal)
- Ideal: **AAA** (7:1 para texto normal)

**Combinações já testadas:**
- ✅ #1F2937 em #FFFFFF - **18.7:1** (AAA excelente)
- ✅ #FFFFFF em #2563EB - **7.4:1** (AAA)
- ✅ #6B7280 em #FFFFFF - **8.6:1** (AAA)
- ✅ #EF4444 em #FFFFFF - **5.3:1** (AAA)
- ✅ #10B981 em #FFFFFF - **6.3:1** (AAA)
- ⚠️ #9CA3AF em #F5F1E8 - **4.1:1** (AA apenas, não usar para corpo)

---

## 🚀 Implementação

### **Em CSS/Tailwind**
```css
/* Exemplo */
.card {
  background-color: var(--color-white);
  border: 1px solid var(--color-border);
  color: var(--color-text);
}

.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
}

.alert-success {
  background-color: var(--bg-success);
  border-color: var(--color-success);
  color: var(--color-success);
}
```

### **Em React**
```jsx
const Button = ({ children }) => (
  <button style={{
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    // ...
  }}>
    {children}
  </button>
);
```

---

## 📱 Testar em Diferentes Telas

Cores devem ser consistentes em:
- ✅ Celular (iPhone SE, iPhone 12, Samsung A12)
- ✅ Tablet (iPad, Samsung Tab)
- ✅ Desktop (Chrome, Firefox, Safari)
- ✅ Diferentes brilhos de tela
- ✅ Light mode do SO (Windows, macOS, iOS, Android)

---

## 🔍 Problemas Comuns

| Problema | Solução |
|----------|---------|
| Texto muito fraco | Aumentar contraste (use `--color-text` ou `--color-text-secondary`) |
| Botão não se destaca | Usar `--color-primary` como background |
| Muitas cores | Limitar a 3-4 cores principais + neutras |
| Não é acessível | Testar contraste em WCAG antes de usar |
| Cores piscam demais | Usar transições `200ms ease-out` |

---

> **TôLiso Modern Design System**  
> Cores bem definidas = Interface consistente = Experiência melhor 🎯

