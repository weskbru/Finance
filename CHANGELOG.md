# 📝 Changelog - TôLiso

Todas as mudanças importantes neste projeto estão documentadas aqui.

---

## [1.0.0] - 2026-03-11

### 🎉 Lançamento Inicial - TôLiso v1.0

**Funcionalidades Principais:**

#### 📅 Calendário Interativo
- Visualizar despesas por dia do mês
- Clicar em um dia para adicionar transação específica
- Indicadores visuais: dias com gastos, dia atual
- Legenda interativa com explicações

#### 💰 Rastreamento de Despesas
- Adicionar transações com valor, descrição e data
- Marcar se é cartão de crédito ou débito
- Lista completa de todas as transações
- Editar/remover transações

#### 📊 Relatório Mensal
- Análise completa de gastos por categoria
- Comparação com orçamento mensal
- Navegação entre meses (anterior/próximo/hoje)
- **Exportar em PDF** formatado

#### 💳 Controle de Cartão de Crédito
- Definir limite mensal
- Acompanhar utilização vs. limite disponível
- Percentual visível
- Alertas quando ultrapassar

#### 🔄 Despesas Recorrentes
- Despesas fixas: aluguel, internet, gym, etc
- Despesas variáveis com teto: supermercado, combustível
- Incluição automática nos cálculos mensais

#### 🎯 Sistema de Alertas Inteligentes
- Velocidade de gasto rápida demais
- Risco de despesas planejadas ultrapassarem limite
- Resumo de fim de semana
- Limite psicológico de "dinheiro livre"
- Cada alerta pode ser ativado/desativado

#### 📱 Interface Mobile-First
- Design totalmente responsivo
- Otimizado para celulares
- Sem suporte a desktop (mobile pura)
- Botões com mínimo 44-48px de toque
- Escalas fluidas com `clamp()` em todos os tamanhos

#### 🏗 Capacitor Integration
- App funciona na web, iOS e Android
- Reutiliza 100% do código React existente
- Pronto para publicar nas App Stores

#### 💾 Armazenamento Local
- Todos os dados salvos no LocalStorage/AsyncStorage
- Sem servidor necessário
- Totalmente offline
- Segurança: dados ficam no dispositivo

### 🛠 Stack Técnico
- React 19.2.3
- TypeScript 5.8.2
- Vite 6.2.0
- jsPDF 2.5.1 + jsPDF-AutoTable 3.8.2
- Capacitor 8.2.0 (para native apps)
- PWA Plugin (funciona offline)

### 📝 Documentação
- README.md completo com exemplos
- CAPACITOR_SETUP.md para desenvolvimento mobile
- Código comentado e estruturado

---

## Roadmap Futuro

### v1.1.0 - Planejado
- [ ] Importar transações via CSV
- [ ] Gráficos interativos de gastos
- [ ] Categorias customizáveis
- [ ] Metas de poupança por categoria
- [ ] Compartilhar relatórios (PDF/email)

### v1.2.0 - Planejado
- [ ] Reconhecimento de receipt (câmera)
- [ ] Sincronização entre dispositivos (opcional)
- [ ] Temas personalizáveis
- [ ] Suporte a múltiplas moedas
- [ ] Backup automático na nuvem

### v2.0.0 - Planejado
- [ ] App web versão desktop
- [ ] Sincronização multi-dispositivo
- [ ] Backend para backup
- [ ] Análise preditiva de gastos
- [ ] Integração com bancos (importar extratos)

---

> **Desenvolvido com ❤️ para ajudar você a nunca mais ficar "liso"!**
>
> **TôLiso** = Estar sem dinheiro? Nunca mais! 💰
