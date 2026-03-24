<<<<<<< HEAD
=======
# 💰 TôLiso - App Mobile de Controle Financeiro

**Um aplicativo mobile-first de controle financeiro pessoal** para gerenciar suas despesas, rastrear gastos por categoria e gerar relatórios detalhados em PDF.

Construído com **React 19**, **TypeScript** e **Vite** - funciona completamente no navegador, sem servidor necessário. Seus dados ficam seguros no LocalStorage do seu dispositivo.

---

## � Sobre TôLiso

**TôLiso** é um nome escolhido para representar a ideia de estar **"tô liso"** (gíria para estar sem dinheiro). 

Este é um app que ajuda você a **nunca mais ficar liso** ao controlar suas finanças com **inteligência e clareza**. Com TôLiso, você terá:

- 📊 Visibilidade total do seu dinheiro
- 🎯 Controle de gastos por categoria
- 📈 Relatórios detalhados mês a mês
- 🚨 Alertas inteligentes antes de ficar "liso"
- 💾 Segurança - seus dados ficam no seu celular

**TôLiso** = Estar sem dinheiro? Nunca mais! 💰

---

## �📱 Mobile-First Design

Este é um **aplicativo otimizado para celular**. A interface foi desenvolvida com prioridade total para dispositivos mobile:

- ✅ Design responsivo que se adapta a qualquer tamanho de tela
- ✅ Navegação intuitiva com botões de toque de 48px
- ✅ Sem suporte a desktop (versão mobile pura)
- ✅ Funciona offline com PWA (Progressive Web App)
- ✅ Rápido e leve, otimizado para conexões lentas

---

## 🎯 O Que É?

Um **gerenciador de despesas sofisticado** que ajuda você a:

- 📅 **Registrar gastos por dia** - Calendário visual para marcar quando você pagou cada conta
- 📊 **Ver relatórios mensais** - Análise completa de gastos por categoria
- 💳 **Controlar cartão de crédito** - Monitorar limite e saldo disponível
- 🔄 **Gerenciar despesas recorrentes** - Incluir contas fixas e variáveis
- 🎯 **Definir orçamentos** - Receber alertas inteligentes quando está gastando demais
- 📑 **Exportar PDF** - Gerar relatórios formatados de qualquer mês

---

## 🚀 Funcionalidades Principais

### 📅 Calendário Interativo
- Visualizar todos os dias do mês
- Destacar dias com despesas registradas
- Marcar o dia atual para referência
- Clicar em um dia para adicionar uma transação específica

### 💰 Rastreamento de Despesas
- Adicionar transações com data, valor e descrição
- Marcar se é de cartão de crédito ou débito
- Visualizar todas as transações em lista
- Editar ou remover transações

### 💳 Cartão de Crédito
- Definir limite mensal
- Acompanhar total gasto vs. limite disponível
- Visualizar percentual de utilização
- Alertar quando gasta acima do limite

### 🔄 Despesas Recorrentes
- **Despesas fixas**: Aluguel, internet, gym (valores conhecidos)
- **Despesas variáveis**: Mercado, combustível (com teto máximo)
- Incluir automaticamente no cálculo mensal

### 📊 Relatório Mensal
- **Análise por categoria**: Quanto gastou em cada tipo de despesa
- **Comparação com orçamento**: Vs. gasto - você ficou abaixo, dentro ou acima?
- **Navegação entre meses**: Ver dados de meses anteriores
- **Exportar em PDF**: Gerar relatório formatado para imprimir ou compartilhar

### 🎯 Sistema de Alertas Inteligentes
- Velocidade de gasto muito rápida no mês
- Risco de despesas planejadas ultrapassarem orçamento
- Resumo de fim de semana
- Limite psicológico de "dinheiro livre"

### ⚙️ Configurações
- Ativar/desativar alertas individualmente
- Escolher quais categorias contar no cálculo
- Modal de configurações intuitivo

---

## 📦 Tecnologias

| Tecnologia | Versão | Uso |
|-----------|--------|-----|
| **React** | 19.2.3 | Framework UI |
| **TypeScript** | 5.8.2 | Type safety |
| **Vite** | 6.2.0 | Build tool / Dev server |
| **jsPDF** | 2.5.1 | Geração de PDF |
| **jsPDF-AutoTable** | 3.8.2 | Tabelas em PDF |
| **PWA Plugin** | - | Funciona offline |

---

## 📁 Estrutura de Arquivos

```
Finance-app/
├── App.tsx                              # Componente principal (dashboard)
├── index.tsx / index.html               # Entry point
├── index.css                            # Estilos mobile-first globais
├── package.json                         # Dependências (npm)
├── vite.config.ts                       # Config do Vite
│
├── hooks/
│   └── useLocalStorage.ts               # Hook para persistir dados no navegador
│
├── src/
│   ├── components/
│   │   ├── Calendar.tsx                 # 📅 Calendário visual com seleção de dias
│   │   ├── DayTransactionModal.tsx      # 📝 Modal para adicionar gasto específico
│   │   ├── MonthlyReport.tsx            # 📊 Relatório mensal com análise
│   │   ├── ExpenseForm.tsx              # Formulário para adicionar despesas
│   │   ├── TransactionList.tsx          # Lista de todas as transações
│   │   ├── Summary.tsx                  # Resumo mensal e alertas
│   │   ├── CreditCardTracker.tsx        # Rastreador do cartão de crédito
│   │   ├── RecurringExpenses.tsx        # Gerenciar despesas fixas
│   │   ├── VariableRecurringExpenses.tsx # Gerenciar despesas variáveis
│   │   └── HistoryManager.tsx           # Histórico de meses passados
│   │
│   ├── data/
│   │   └── types.ts                     # Tipos TypeScript (Transaction, Alert...)
│   │
│   └── lib/
│       ├── exporters.ts                 # Exportar dados para PDF
│       └── historyUtils.ts              # Cálculos de histórico mensal
│
└── public/
    └── manifest.json                    # Configuração PWA
```

---

## 💾 Dados Armazenados

Tudo é salvo no **LocalStorage** do navegador (sem servidor):

- ✅ Todas as transações (data, valor, descrição)
- ✅ Despesas recorrentes (fixas e variáveis)
- ✅ Limite do cartão de crédito
- ✅ Orçamento mensal
- ✅ Histórico de snapshots de meses anteriores
- ✅ Configurações de alertas e preferências

**Segurança**: Seus dados ficam **100% no seu dispositivo** e nunca saem dele.

---

## 🔧 Como Instalar e Rodar

### Requisitos
- **Node.js** 18+ (ou usar via WSL no Windows)
- **npm** ou **yarn**
- Para Android/iOS: **Capacitor** (integrado)

### Instalação

```bash
# Clonar ou extrair o projeto
cd Finance-app

# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Fazer build para produção
npm run build

# Preview da build
npm run preview
```

Acesse `http://localhost:5173` no navegador.

---

## 📱 Usar como App Native (iOS/Android)

### Setup Capacitor

```bash
# Já está instalado no projeto
npm install
npx cap init

# Adicionar plataformas nativas
npx cap add ios
npx cap add android

# Sincronizar código
npm run build
npx cap sync
```

### Testar no Dispositivo

```bash
# iOS (macOS apenas)
npx cap open ios
# Xcode abre - clique em "Run"

# Android
npx cap open android
# Android Studio abre - clique em "Run"
```

**Precisa de ajuda com setup?**
- 🤖 [Android Studio Setup Guide](ANDROID_SETUP.md) - Instalação completa do emulador
- 🍎 [Xcode Setup Guide](XCODE_SETUP.md) - Instalação do simulador iOS (macOS)

### Build e Publicar

```bash
# iOS App Store
npx cap build:ios
# Use Xcode para assinar e publicar

# Google Play Store
npx cap build:android
# Use Play Console para upload
```

---

## 🎨 Tema e Design

- **Cores**: Moderno e minimalista (fundo claro #F5F1E8, cards brancos #FFFFFF)
- **Paleta Principal**: Azul (#2563EB) para ações, Verde (#10B981) para sucesso
- **Tipografia**: Inter font family (ou fallback do sistema) com escala responsiva
- **Touch-Friendly**: Todos os botões e inputs têm mínimo 44-48px para fácil toque
- **Design System**: Veja [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) para especificações completas

**Novo**: Implementamos um design system moderno e minimalista! Consulte [DESIGN_IMPLEMENTATION.md](DESIGN_IMPLEMENTATION.md) para aprender como usar componentes e cores.

---

## 📝 Exemplos de Uso

### Adicionar um gasto
1. Clique em um dia no calendário
2. Digite o valor em reais (R$)
3. Adicione uma descrição (ex: "Combustível")
4. Marque se foi no cartão de crédito ou débito
5. Confirme para salvar

### Gerar relatório mensal
1. Navegue até a aba "Relatório Mensal"
2. Use os botões para escolher outro mês se quiser
3. Veja o breakdown por categoria (fixo, cartão, débito, variável)
4. Clique em "Exportar PDF" para baixar o relatório

### Definir orçamento
1. Acesse as configurações
2. Defina o orçamento esperado
3. Ative/desative alertas conforme preferir
4. Salve as alterações

---

## 📖 Documentação Completa

Aqui estão todos os guias disponíveis:

| Guia | Descrição | Tempo |
|------|-----------|-------|
| **[REFERENCE.md](REFERENCE.md)** | 🚀 **COMECE AQUI** - Quick reference de cores, componentes e padrões | 5 min |
| **[DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)** | 🎨 Especificações completas: cores, tipografia, spacing, componentes | 15 min |
| **[DESIGN_IMPLEMENTATION.md](DESIGN_IMPLEMENTATION.md)** | 💻 Exemplos práticos de código para cada componente | 20 min |
| **[COLOR_PALETTE.md](COLOR_PALETTE.md)** | 🎨 Paleta visual e contextos de uso para cada cor | 10 min |
| **[COMPONENT_CHECKLIST.md](COMPONENT_CHECKLIST.md)** | ✅ Roadmap passo-a-passo para integrar design em componentes | 30 min |
| **[QUICK_START.md](QUICK_START.md)** | ⚡ Atalhos e cheat-sheet para desenvolvimento diário | 3 min |
| **[CAPACITOR_SETUP.md](CAPACITOR_SETUP.md)** | 🔌 Configuração do Capacitor para web + native | 10 min |
| **[ANDROID_SETUP.md](ANDROID_SETUP.md)** | 🤖 Instalação Android Studio e emulador | 20 min |
| **[XCODE_SETUP.md](XCODE_SETUP.md)** | 🍎 Instalação Xcode e simulador iOS (macOS) | 20 min |
| **[CHANGELOG.md](CHANGELOG.md)** | 📝 Histórico de versões e roadmap | 5 min |

**CSS Styles:**
| Arquivo | Descrição |
|---------|-----------|
| [styles.modern.css](styles.modern.css) | 💅 CSS moderno com variáveis, componentes e responsividade (use este!) |
| [index.css](index.css) | 🎯 Global styles mobile-first (base, pode manter) |

---

## �🐛 Reportar Problemas

Se encontrar bugs ou tiver sugestões, verifique:
- Browser está atualizado
- LocalStorage não está desabilitado
- Tem espaço suficiente no navegador

---

## 📄 Licença

**TôLiso** é um projeto pessoal aberto para uso e melhorias. Você é livre para usar, modificar e distribuir conforme necessário.
>>>>>>> develop

