# 🍎 Xcode Setup - TôLiso (macOS)

Guia completo para instalar Xcode e testar o app TôLiso no simulador ou dispositivo iOS.

---

## 📥 Instalação do Xcode

### 1️⃣ Via App Store (macOS)
1. Abra **App Store**
2. Procure por **"Xcode"**
3. Clique em **"Get" → "Install"**
4. Autentique com sua Apple ID se requisitado
5. Aguarde o download e instalação (~15-30 GB)

### 2️⃣ Via Command Line (Alternativa)
```bash
xcode-select --install
```

### 3️⃣ Verificar Instalação
```bash
xcode-select --version
# Output: xcode-select version 2345 (ou similar)
```

---

## 📱 Configurar Simulador iOS

### Passo 1: Abrir Xcode
```bash
open /Applications/Xcode.app
```

### Passo 2: Acessar Device Simulator
1. Xcode → **Xcode → Settings → Locations**
2. Confirme que **"Command Line Tools"** está selecionado
3. Feche Settings

### Passo 3: Abrir Simulador iOS
```bash
open /Applications/Xcode.app/Contents/Developer/Applications/Simulator.app
```

### Passo 4: Escolher Dispositivo
1. Simulador abre
2. Clique em **Hardware → Device → iOS [versão] → iPhone 15**
3. Aguarde carregar

---

## 🚀 Testar TôLiso no iOS

### Passo 1: Garantir que o App está Compilado
```bash
npm run build
```

### Passo 2: Sincronizar com iOS
```bash
npx cap sync ios
```

### Passo 3: Abrir no Xcode
```bash
npx cap open ios
```

### Passo 4: Compilar & Rodar
1. Xcode abre com o projeto
2. Selecione um simulador en device (canto superior esquerdo)
   - Exemplo: **iPhone 15 (17.4 Simulator)**
3. Clique em **Product → Run** (ou use ⌘ + R)
4. Aguarde a compilação...

### Output Esperado
```
✅ Build Successful
✅ App instalado no simulador
📱 Se tudo correr bem, TôLiso abre automaticamente!
```

---

## 📱 Testando em Dispositivo Físico

Se preferir testar em um iPhone real:

### Pré-requisitos
- Ter uma conta Apple Developer
- Certificado de desenvolvimento válido
- Seu iPhone conectado via USB

### Configurar Projeto
1. No Xcode, selecione **App → Targets → App**
2. Vá para **Signing & Capabilities**
3. Marque ✅ **Automatically manage signing**
4. Selecione sua **Team** (sua conta Apple Developer)

### Instalar no iPhone
1. Conecte seu iPhone ao Mac via USB
2. Confie no certificado no seu iPhone:
   - **Configurações → Geral → Gerenciar Armazenamento → [seu certificado] → Trust**
3. No Xcode, selecione seu **iPhone** em cima (perto do botão Run)
4. Clique **Product → Run** (⌘ + R)

---

## ⚠️ Certificados de Desenvolvimento

Se vir erro: **"Code Signing Identity Not Found"**

### Solução:
1. Abra **Xcode → Settings → Accounts**
2. Clique em **"Manage Accounts..."**
3. Clique em seu nome (Apple ID)
4. Clique em **"Manage Certificates..."**
5. Clique em **"+"** para adicionar um certificado iOS Development
6. Siga os passos

---

## 🐛 Troubleshooting iOS

### Simulador não consegue rodar
```bash
# Resetar simulador
xcrun simctl erase all
xcrun simctl create "iPhone 15" com.apple.CoreSimulator.CoreSimulatorService iPhone15

# Tentar rodar novamente
npx cap open ios
```

### Erro: "Could not find a valid provisioning profile"
- Certifique-se de que sua Team está selecionada
- Xcode → Settings → Accounts → Manage Certificates

### Build lenta ou travada
```bash
# Limpar build cache
rm -rf ios/App/Pods
rm -rf ios/App/Podfile.lock
npx cap sync ios
```

### Erro: "CocoaPods not installed"
```bash
# Instalar CocoaPods
sudo gem install cocoapods
cd ios/App
pod install
cd ../..
```

---

## ✅ Checklist de Sucesso

- ✅ Xcode instalado
- ✅ Simulador iOS criado
- ✅ App compila sem erros
- ✅ App instala no simulador
- ✅ TôLiso abre e funciona
- ✅ Calendário mostra corretamente
- ✅ Transações salvam localmente

---

## 📚 Documentação Oficial

- [Xcode Docs](https://developer.apple.com/xcode/)
- [iOS Simulator](https://developer.apple.com/simulator/)
- [Capacitor iOS Docs](https://capacitorjs.com/docs/ios)
- [Apple Developer Account](https://developer.apple.com/account/)

---

## 🎯 Próximos Passos Após Testar

1. ✅ Verificar que tudo funciona no simulador
2. ⏳ Build de produção: `npx cap build:ios`
3. ⏳ Criar certificado de distribuição
4. ⏳ Criar conta Apple Developer Program
5. ⏳ Publicar TôLiso na App Store

---

> **Desenvolvido com ❤️ para TôLiso!**
> 
> Se tiver dúvidas, volte aqui!
