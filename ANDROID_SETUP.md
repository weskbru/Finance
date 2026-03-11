# 📱 Android Studio Setup - TôLiso

Guia completo para instalar Android Studio e testar o app TôLiso no emulador ou dispositivo.

---

## 📥 Instalação do Android Studio

### 1️⃣ Download
1. Acesse: https://developer.android.com/studio
2. Clique em **"Download Android Studio"**
3. Selecione a versão para **Windows** (ou seu SO)
4. Aceite os termos e baixe o instalador

### 2️⃣ Instalar
1. Execute o instalador `.exe`
2. Próximo → Próximo → Próximo
3. **Marque estas opções:**
   - ✅ Android SDK
   - ✅ Android SDK Platform
   - ✅ Performance (Intel ® HAXM) - **importante para emulador**
4. Conclua a instalação

### 3️⃣ Primeiro Início
1. Android Studio abre
2. Clique em **"Next"** varias vezes
3. Escolha **"Standard" setup** (recomendado)
4. Selecione um tema (Light/Dark)
5. Aguarde o download dos componentes (pode levar 10-30 min)

---

## 🤖 Configurar Emulador Android

### Passo 1: Abrir AVD Manager
1. No Android Studio → Menu: **Tools → Device Manager** (ou AVD Manager)
2. Clique em **"Create device"**

### Passo 2: Escolher Dispositivo
- Selecione **"Pixel 6"** (recomendado para teste)
- Clique **"Next"**

### Passo 3: Escolher Sistema Operacional
- Selecione **"API Level 33"** ou superiores
- Se não estiver instalado, clique em **"Download"** (espere terminar)
- Clique **"Next"**

### Passo 4: Nomear & Criar
- Nome: `Pixel_6_API_33` (qualquer nome)
- Verifique as opções (deixe padrão)
- Clique **"Finish"**

### Passo 5: Iniciar Emulador
- Na lista de devices, clique no botão ▶️ ao lado do seu device
- Aguarde o Android carregar (pode levar 2-5 min na primeira vez)

---

## 🚀 Testar TôLiso no Android

### Passo 1: Garantir que o App está Compilado
```bash
npm run build
```

### Passo 2: Syncronizar com Android
```bash
npx cap sync android
```

### Passo 3: Abrir no Android Studio
```bash
npx cap open android
```

### Passo 4: Compilar & Instalar
1. Android Studio abre com o projeto
2. Aguarde o índexing (pode levar alguns segundos)
3. Clique em **Build → Build Bundle(s) / APK(s) → Build APK(s)** (ou use o atalho ▶️)
4. Selecione o emulador em execução
5. Clique **"Run"** (botão ▶️ verde)
6. Aguarde a compilação...

### Output Esperado
```
✅ Gradle build successful
✅ App instalado no emulador
📱 Se tudo correr bem, TôLiso abre automaticamente!
```

---

## 📱 Testando em Dispositivo Físico

Se preferir testar em seu celular real:

### Ativar Modo Desenvolvedor (Android)
1. **Configurações → Sobre o telefone**
2. Toque 7 vezes em **"Número de compilação"**
3. Volte para **Configurações → Opções do desenvolvedor**
4. Marque: ✅ **Depuração USB**

### Conectar Celular
1. Plugue seu celular no PC via USB
2. Autorize a depuração no celular (aparece um pop-up)

### Instalar no Celular
```bash
npm run build
npx cap sync android
npx cap open android
# Selecione seu dispositivo (não o emulador)
# Clique Run ▶️
```

---

## 🐛 Troubleshooting

### Emulador não inicia
```
Solução: Desabilitar Hyper-V (Windows)
1. Painel de Controle → Programas e Recursos
2. Ativar ou desativar recursos do Windows
3. Desmarque: ☐ Hyper-V
4. Reinicie o PC
5. Tente novamente
```

### Gradle build falha
```bash
# Limpar cache
cd android
./gradlew clean
cd ..
npx cap sync android
```

### Dispositivo não aparece na lista
```bash
# Listar dispositivos conectados
adb devices

# Se nada aparecer, reinstale os drivers:
# 1. Desconectar celular
# 2. No Android Studio: Tools → SDK Manager
# 3. Aba "SDK Tools" → Marque "Android SDK Platform-Tools"
# 4. Instale, reconecte o celular
```

### Erro: "ANDROID_HOME not set"
```bash
# Windows PowerShell como Admin:
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\your_user\AppData\Local\Android\Sdk", "User")

# Reinicie o PC
```

---

## ✅ Checklist de Sucesso

- ✅ Android Studio instalado
- ✅ Emulador criado
- ✅ App compila sem erros
- ✅ App instala no emulador
- ✅ TôLiso abre e funciona
- ✅ Calendário mostra corretamente
- ✅ Transações salvam localmente

---

## 📚 Documentação Oficial

- [Android Studio Docs](https://developer.android.com/studio/intro)
- [Android Emulator](https://developer.android.com/studio/run/emulator)
- [Capacitor Android Docs](https://capacitorjs.com/docs/android)

---

## 🎯 Próximos Passos Após Testar

1. ✅ Verificar que tudo funciona no emulador
2. ⏳ Build de produção: `npx cap build:android`
3. ⏳ Gerar APK/AAB para App Store
4. ⏳ Criar conta Google Play Developer
5. ⏳ Publicar TôLiso em produção

---

> **Desenvolvido com ❤️ para TôLiso!**
> 
> Se tiver dúvidas, volte aqui!
