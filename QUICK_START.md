# ⚡ Quick Start - TôLiso Development

Atalhos e cheat-sheet para desenvolvimento diário do TôLiso.

---

## 🚀 Iniciar Projeto

### Primeira Vez
```bash
cd ~/Desktop/PROJETOS-AEB/Finance-app
npm install
npm run build
npx cap sync
```

### Desenvolver Normalmente
```bash
# Terminal 1: Dev server web (hot reload)
npm run dev
# Acessa: http://localhost:5173

# Terminal 2: Sincronizar mudanças
npx cap sync android
npx cap sync ios
```

---

## 📱 Testar em Emuladores

### Android
```bash
npx cap open android
# Clique Run ▶️ (ou use Shift+F10 no Android Studio)
```

### iOS (macOS)
```bash
npx cap open ios
# Clique Run ▶️ (ou use ⌘+R no Xcode)
```

---

## 🔄 Fluxo de Desenvolvimento

```
1. Editar código em src/
2. Salvar arquivo (hot reload automático no web)
3. Executar: npm run build
4. Executar: npx cap sync
5. Re-abrir app no emulador (ou use live reload)
6. Testar as mudanças
```

---

## 📦 Build para Produção

### Android
```bash
npm run build
npx cap sync android
npx cap build:android
# Gera: android/app/build/outputs/bundle/release/app-release.aab
# Upload em: Google Play Console
```

### iOS
```bash
npm run build
npx cap sync ios
npx cap build:ios
# Usa Xcode pra assinar e enviar pra App Store
```

---

## 🐛 Troubleshooting Rápido

| Problema | Solução |
|----------|---------|
| Build falha | `npm run build` + `npx cap sync` |
| App desatualizado no emulador | Limpar app e reinstalar |
| Porta 5173 em uso | `npm run dev -- --port 3000` |
| Node não encontrado | Em WSL: `npx` funciona; no Windows: instalar Node.js |
| Gradle error | `cd android && ./gradlew clean && cd ..` |
| Xcode error | `rm -rf ios/App/Pods && npx cap sync ios` |

---

## 📂 Estrutura de Pastas

```
toliso-finance/
├── src/                  ← Editar aqui (React)
│   ├── components/       ← Componentes reutilizáveis
│   ├── lib/              ← Funções auxiliares
│   └── data/             ← Tipos e constantes
├── dist/                 ← Build web (não editar)
├── android/              ← Projeto Android (Gradle)
└── ios/                  ← Projeto iOS (Xcode)
```

---

## 🔑 Arquivos Importantes

| Arquivo | Uso |
|---------|-----|
| `App.tsx` | Componente raiz (lógica principal) |
| `src/components/` | Componentesy UI |
| `src/lib/exporters.ts` | Export PDF |
| `src/hooks/useLocalStorage.ts` | Persistência de dados |
| `capacitor.config.ts` | Config do app nativo |
| `vite.config.ts` | Config build web |
| `package.json` | Dependências |

---

## 📋 Commands Úteis

```bash
# Status geral
npx cap status

# Ver o que mudou
npx cap platform details android
npx cap platform details ios

# Atualizar um plugin
npm install plugin-name
npx cap sync

# Reset completo
rm -rf dist android ios node_modules
npm install
npm run build
npx cap add android
npx cap add ios
```

---

## 🎯 Desenvolvimento Produtivo

### Setup VS Code Extensions (Recomendado)
- ES7+ React/Redux/React-Native snippets
- Prettier - Code formatter
- TypeScript Vue Plugin
- Thunder Client / REST Client

### Hot Reload no Web
Automático! Edite e salve → browser atualiza

### Hot Reload no Native (iOS/Android)
Não suportado automaticamente. Precisa:
1. Editar código
2. `npm run build`
3. `npx cap sync`
4. Re-abrir app no emulador (ou use live reload plugin)

---

## 📝 Checklist Pré-Deploy

- [ ] Código compila sem erros
- [ ] Testado no Android emulator
- [ ] Testado no iOS simulator (ou dispositivo)
- [ ] Sem console errors/warnings
- [ ] Responsivo em diferentes tamanhos
- [ ] Todas as funcionalidades funcionam
- [ ] LocalStorage salva corretamente
- [ ] PDF export funciona
- [ ] App ícone está definido
- [ ] Splash screen configurada

---

## 🚀 Deploy Checklist

### Antes de Publicar
```bash
# Build final
npm run build

# Sincronizar
npx cap sync

# Verificar pastas
ls android/app/build/outputs/
ls ios/build/

# Testar em device físico
npx cap open android  # ou npm cap open ios
```

### Android → Google Play
1. Criar conta [Google Play Console](https://play.google.com/console)
2. Criar novo app
3. Preencher informações (descrição, screenshot, etc)
4. Upload APK/AAB em "Internal Testing"
5. Testar antes de publicar
6. Submeter para review

### iOS → App Store
1. Criar conta [App Store Connect](https://appstoreconnect.apple.com)
2. Criar novo app
3. Preencher formulário e screenshots
4. Build em Xcode com certificado de distribuição
5. Submeter para review

---

## 💬 Depois da Publicação

```bash
# Ver versão atual
grep '"version"' package.json

# Atualizar versão
npm version patch   # 1.0.0 → 1.0.1 (bugfix)
npm version minor   # 1.0.0 → 1.1.0 (feature)
npm version major   # 1.0.0 → 2.0.0 (breaking)

# Commit + tag
git add .
git commit -m "Release v1.1.0"
git tag v1.1.0
git push origin --tags
```

---

> **Keep it simple, keep it tested, keep it live!**
>
> TôLiso - Nunca mais fique liso! 💰
