# 📱 TôLiso - Guia de Desenvolvimento Mobile com Capacitor

Este guia explica como desenvolver e publicar o app **TôLiso** como um app nativo iOS/Android usando Capacitor.

---

## 🚀 Quick Start

### 1. Primeiro Build
```bash
npm run build
npx cap sync
```

### 2. Desenvolver
```bash
# Terminal 1: Rodar o dev server
npm run dev

# Terminal 2: Sincronizar mudanças
npx cap sync
```

### 3. Testar no Dispositivo

**Android:**
```bash
npx cap open android
# Clique em "Run" no Android Studio
```

**iOS (macOS):**
```bash
npx cap open ios
# Clique em "Run" no Xcode
```

---

## 📦 Dependências Instaladas

```json
{
  "@capacitor/core": "^8.2.0",
  "@capacitor/cli": "^8.2.0",
  "jspdf": "2.5.1",
  "jspdf-autotable": "3.8.2"
}
```

### Plugins Adicionais Disponíveis

```bash
# Compartilhar PDF (Recomendado)
npm install @capacitor/share

# Acessar câmera (Para futuras features)
npm install @capacitor/camera

# Sistema de arquivos nativo
npm install @capacitor/filesystem

# Notificações push
npm install @capacitor/local-notifications

# Armazenamento nativo
npm install @capacitor/preferences
```

---

## 🔄 Fluxo de Trabalho

### Desenvolvimento Local
```bash
npm run dev
# Acessa em http://localhost:5173
# Funciona no navegador normalmente
```

### Sincronizar com Nativo
```bash
# A cada mudança importante:
npm run build
npx cap sync ionic/ios
npx cap sync ionic/android
```

### Debugar no Dispositivo
- **Android**: Chrome DevTools → chrome://inspect
- **iOS**: Safari → Develop → seu dispositivo

### Build para Produção
```bash
npm run build
npx cap build android    # Gera APK/AAB
npx cap build ios        # Gera IPA
```

---

## 📋 Estrutura de Projeto com Capacitor

```
toliso-finance/
├── src/                           # Código React (MANTÉM IGUAL)
├── dist/                          # Build web (gerado por npm run build)
├── android/                       # Projeto Android Studio
│   ├── app/
│   ├── gradle/
│   └── ... arquivos Android
├── ios/                           # Projeto Xcode
│   ├── App/
│   ├── Pods/
│   └── ... arquivos iOS
├── capacitor.config.ts            # Config do Capacitor
├── package.json
└── vite.config.ts
```

---

## 🔑 Config Importante (capacitor.config.ts)

```typescript
{
  appId: 'com.toliso.finance',      // Bundle ID único (iOS) / Package ID (Android)
  appName: 'TôLiso',                 // Nome exibido no device
  webDir: 'dist',                    // Pasta do build web
  server: {
    androidScheme: 'https'           // Segurança Android
  }
}
```

---

## 🐛 Troubleshooting

### Build Fails (npm run build)
```bash
# Limpar cache
rm -rf dist node_modules package-lock.json
npm install
npm run build
```

### Capacitor não sincroniza
```bash
# Reinstalar Capacitor
npm install @capacitor/core @capacitor/cli
npx cap sync
```

### Erro no Android Studio
- ✅ File → Sync Now
- ✅ Build → Rebuild Project
- ✅ Build → Clean Project

### Erro no Xcode
- ✅ Product → Clean Build Folder (Cmd+Shift+K)
- ✅ Product → Build (Cmd+B)

---

## 📤 Publicar na App Store / Google Play

### Android (Google Play Store)
1. Gerar APK/AAB:
```bash
npx cap build android --release
```
2. Fazer upload em [Google Play Console](https://play.google.com/console)

### iOS (App Store)
1. Gerar IPA:
```bash
npx cap build ios --release
```
2. Fazer upload em [App Store Connect](https://appstoreconnect.apple.com)

---

## 💡 Dicas de Performance

1. **Lazy Load Components** - Divida o App em telas
2. **Optimize Images** - Use WebP/compressao
3. **Remove Unused Packages** - Mantenha bundle pequeno
4. **Service Workers** - PWA + Native = offline perfeito

---

## 📚 Documentação Oficial

- [Capacitor Docs](https://capacitorjs.com)
- [Android Development](https://developer.android.com)
- [iOS Development](https://developer.apple.com)

---

## 🎯 Próximos Passos

1. ✅ Setup básico completo
2. ⏳ Testar no Android/iOS
3. ⏳ Adicionar ícones e splash screens
4. ⏳ Configurar certificados
5. ⏳ Publicar nas lojas

---

> **Desenvolvido com ❤️ para TôLiso - Nunca mais fique sem controle das suas finanças!**
