# 🎨 TôLiso Design System

Um sistema de design limpo, minimalista e mobile-first para o app de controle financeiro.

---

## 📋 Visão Geral

O TôLiso segue uma filosofia de **simplicidade elegante**, inspirada em apps fintech e produtividade modernos. A interface é limpa, com muito espaço em branco, tipografia clara e uma hierarquia visual intuitiva.

---

## 🎯 Princípios de Design

1. **Mobile-First** - Otimizado para telas pequenas
2. **Minimalista** - Apenas elementos essenciais
3. **Acessível** - Alta legibilidade e contraste
4. **Moderno** - Design limpo e contemporâneo
5. **Funcional** - Cada elemento tem propósito

---

## 🎨 Sistema de Cores

### Paleta Primária

#### 1. **Base / Background**
```
#F5F1E8
Cor: Bege/Paper Tone
Uso: Background principal da app
Sensação: Quente, confortável, minimalista
Similar a: Papel de caderno de alta qualidade
```

#### 2. **Primary Action**
```
#FFF3B0
Cor: Amarelo Vibrante (cor solicitada)
Uso: Botões, highlights, elementos selecionados, ações principais
Sensação: Caloroso, energético, ação clara
```

#### 3. **Neutral Text**
```
#1F2937
Cor: Cinza Grafite Escuro
Uso: Títulos, números, descrições, corpo de texto
Sensação: Legível, confiável, profissional
Contraste: AAA em fundo papel/branco
```

### Cores Secundárias

#### Accent (Hover / Light Highlights)
```
#FFFAED
Cor: Amarelo Muito Claro
Uso: Estados hover, highlights leves, backgrounds de cards ao passar mouse
```

#### Status Colors

```
Success:  #10B981 (Verde)  → Transações confirmadas, saldo positivo
Warning:  #F59E0B (Âmbar)  → Alertas, limites próximos
Error:    #EF4444 (Vermelho) → Erros, déficit
Neutral:  #9CA3AF (Cinza)  → Informações secundárias, desabilitado
```

#### Backgrounds Complementares

```
White:    #FFFFFF  → Cards, modais, overlays
Light:    #F9FAFB  → Backgrounds alternativos, subtle divisions
```

---

## 🔤 Tipografia

### Fonte Recomendada
- **Primary**: Inter (Google Fonts)
- **Fallback**: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif

### Hierarquia Tipográfica

#### Titles / Headlines
```
Font Size: 28–32px (mobile/tablet)
Font Weight: 600–700
Line Height: 1.2
Color: #1F2937
Uso: Títulos principais de páginas/modais
```

#### Section Titles / Headings
```
Font Size: 18–20px
Font Weight: 600
Line Height: 1.3
Color: #1F2937
Uso: Títulos de seções, cards principais
```

#### Body Text
```
Font Size: 14–16px
Font Weight: 400
Line Height: 1.5–1.6
Color: #1F2937
Uso: Descrições, labels, texto de suporte
```

#### Numbers & Financial Values
```
Font Size: 16–24px (contexto-dependente)
Font Weight: 600–700
Font Family: Monospace opcional (para alinhamento)
Color: #2563EB (valores positivos) ou #EF4444 (negativos)
Uso: Valores de transações, saldos, totais
```

#### Small Text / Captions
```
Font Size: 12–13px
Font Weight: 400
Line Height: 1.4
Color: #6B7280
Uso: Timestamps, hints, informações secundárias
```

---

## 🎚 Espaçamento (spacing scale)

```
Base: 4px (1 unit)

xs:   4px   (1 unit)
sm:   8px   (2 units)
md:  12px   (3 units)
lg:  16px   (4 units)
xl:  24px   (6 units)
2xl: 32px   (8 units)
3xl: 48px   (12 units)
```

**Mobile padding/margin pattern:**
- Container padding: 16px (lg)
- Section gap: 16px (lg)
- Card internal padding: 16px (lg)
- Element gap: 12px (md)

---

## 🔲 Componentes Principais

### Cards
```
Background: #FFFFFF
Border: 1px solid #E5E7EB
Border Radius: 12px
Padding: 16px
Shadow: 0 1px 3px rgba(0,0,0,0.08)
Hover Shadow: 0 4px 12px rgba(0,0,0,0.12)
Usado em: Transações, resumos, cards de dados
```

### Buttons

#### Primary Button
```
Background: #FFF3B0
Text Color: #1F2937
Border Radius: 8px
Padding: 12px 20px
Font Weight: 600
Font Size: 14-16px
Min Height: 48px (touchable)
Hover: Background #1D4ED8
Active: Background #1E40AF
State Disabled: Opacity 50%
```

#### Secondary Button
```
Background: transparent
Border: 2px solid #FFF3B0
Text Color: #FFF3B0
Border Radius: 8px
Padding: 10px 18px
Hover Background: #FFFAED
```

#### Tertiary Button
```
Background: transparent
Text Color: #2563EB
Light Hover Background: #FFFAED
No border
```

### Floating Action Button (FAB)
```
Size: 56px diameter
Background: #FFF3B0
Icon Color: #1F2937
Border Radius: 50%
Shadow: 0 4px 12px rgba(255, 243, 176, 0.3)
Position: Fixed, bottom-right
Safe Area Padding: bottom 20px, right 20px
Hover/Active: Scale 1.1, shadow increase
```

### Text Input / Form Fields
```
Background: #FFFFFF
Border: 1px solid #E5E7EB
Border Radius: 8px
Padding: 12px 14px
Font Size: 14-16px
Color: #1F2937
Placeholder Color: #9CA3AF
Focus: Border #FFF3B0, shadow 0 0 0 3px #FFFAED
Min Height: 44px (touchable)
```

### Calendar Grid
```
Day Cell:
  - Background: transparent (normal), #F9FAFB (com transação)
  - Border: 1px solid #E5E7EB (normal), 2px solid #FFF3B0 (com transação)
  - Border Radius: 8px
  - Aspect Ratio: 1:1
  - Padding: 8px
  - Day number: Font size 14px, weight 600, color #1F2937
  - Indicator: Small dot or count at bottom

Header (Mon, Tue, etc):
  - Font Size: 12px
  - Font Weight: 600
  - Color: #6B7280
  - Text Align: center
```

### Transaction List Item
```
Layout: Horizontal card com icon | description-amount | chevron

Icon:
  - Size: 40px
  - Background: #F3F4F6
  - Border Radius: 8px
  - Emoji ou símbolo

Description:
  - Title: 14px, weight 600, color #1F2937
  - Subtitle: 12px, weight 400, color #6B7280

Amount:
  - Font: 16px, weight 600
  - Color: #FFF3B0 (entrada), #EF4444 (saída)
  - Text Align: right

Spacing: 12px between elements
Padding: 12px vertical, 12px horizontal
Border Radius: 8px
Background: #FFFFFF quando em card, transparent em list
```

### Summary Card
```
Background: #FFFFFF
Border Radius: 12px
Padding: 20px
Shadow: 0 1px 3px rgba(0,0,0,0.08)

Title:
  - Font: 13px, weight 500, color #6B7280
  - Letter spacing: 0.5px

Value:
  - Font: 32px, weight 700, color #FFF3B0 (positivo) ou #EF4444 (negativo)

Subtitle:
  - Font: 12px, weight 400, color #9CA3AF
  - Example: "de R$ 5.000"
```

### Alert / Banner
```
Background: Colored (warning: #FEF3C7, error: #FEE2E2, success: #ECFDF5)
Border Left: 4px solid color (warning: #F59E0B, etc)
Border Radius: 8px
Padding: 12px 14px
Text Color: Dark shade of background color
Icon: Left side, 20px

Font Size: 14px
Line Height: 1.5
```

---

## 📐 Breakpoints

```
Mobile:  0px - 640px   (default, mobile-first)
Tablet:  641px - 1024px
Desktop: 1025px+
```

---

## 🎬 Animações & Transitions

```
Button Hover: 150ms ease-out
Card Hover: 200ms ease-out
Page Transition: 300ms ease-out
Scroll: Smooth
Opacity/Color: 200ms ease-out
```

---

## 📏 Border Radius

```
Small:   4px  (minimal rounding)
Medium:  8px  (buttons, inputs, small cards)
Large:  12px  (cards, modals)
XL:     16px  (large containers)
Full:  50%    (circles, avatars, FAB)
```

## 🌑 Shadow System

```
sm:  0 1px 2px rgba(0, 0, 0, 0.05)
md:  0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.02)
lg:  0 4px 12px rgba(0, 0, 0, 0.12)
xl:  0 10px 30px rgba(0, 0, 0, 0.15)
```

---

## 🎨 Design Tokens (CSS Variables)

```css
/* Colors */
--color-base: #F5F1E8;
--color-white: #FFFFFF;
--color-light: #F9FAFB;
--color-primary: #FFF3B0;
--color-text: #1F2937;
--color-text-secondary: #6B7280;
--color-text-muted: #9CA3AF;
--color-border: #E5E7EB;
--color-accent: #FFFAED;
--color-success: #10B981;
--color-warning: #F59E0B;
--color-error: #EF4444;

/* Typography */
--font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
--font-size-xs: 12px;
--font-size-sm: 14px;
--font-size-base: 16px;
--font-size-lg: 18px;
--font-size-xl: 20px;
--font-size-2xl: 28px;

/* Spacing */
--spacing-xs: 4px;
--spacing-sm: 8px;
--spacing-md: 12px;
--spacing-lg: 16px;
--spacing-xl: 24px;

/* Border Radius */
--radius-sm: 4px;
--radius-md: 8px;
--radius-lg: 12px;
--radius-xl: 16px;
--radius-full: 50%;

/* Shadows */
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 1px 3px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 4px 12px rgba(0, 0, 0, 0.12);
```

---

## ✅ Checklist de Implementação

- [ ] Reset CSS (normalizar estilos)
- [ ] Variáveis CSS aplicadas
- [ ] Typography system implementado
- [ ] Card component atualizado
- [ ] Button styles atualizados
- [ ] Form inputs estilizados
- [ ] Navigation / Header
- [ ] Calendar redesenhado
- [ ] Transaction list atualizada
- [ ] Summary cards estilizados
- [ ] Floating action button
- [ ] Responsive tests
- [ ] Dark mode (opcional)

---

## 🌍 Inspiração & Referências

Apps similares com design limpo:

- **N26** - Design clean, paper-tone background
- **Wise** - Minimalist, good hierarchy
- **Revolut** - Modern cards, clear typography
- **YNAB** (You Need A Budget) - Focused, minimal interface
- **Apple Notes** - Paper-like, clean aesthetic

---

## 📱 Mobile-First Approach

1. Design para dispositivos pequenos (375px) primeiro
2. Adicionar complexidade progressivamente
3. Touch targets mínimos: 44-48px
4. Single column layout como padrão
5. Scroll vertical, não horizontal

---

## 🎯 Próximos Passos

1. Aplicar design system aos componentes existentes
2. Criar biblioteca de componentes reutilizáveis
3. Documentar casos de uso com screenshots
4. Testar em dispositivos reais
5. Iterar baseado em feedback

---

> **TôLiso Design System v1.0**  
> Minimalista. Mobile-first. Moderno.  
> Inspirado em apps fintech e produtividade de classe mundial.
