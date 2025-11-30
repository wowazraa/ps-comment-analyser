# 🚀 Web Sitesi Olarak Yayınlama Rehberi

Uygulamanızı arkadaşlarınızla paylaşmak için web sitesi olarak yayınlayabilirsiniz. En kolay ve ücretsiz yöntem **Vercel** kullanmaktır.

## 📋 Hızlı Başlangıç (5 Dakika)

### Yöntem 1: GitHub + Vercel (Önerilen - En Kolay)

#### Adım 1: GitHub'a Yükleme

1. **GitHub'da yeni bir repository oluşturun**:
   - [github.com/new](https://github.com/new) adresine gidin
   - Repository adı: `ps-comment-analyser` (veya istediğiniz isim)
   - Public veya Private seçin
   - "Create repository" tıklayın

2. **Projeyi GitHub'a push edin**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - App Review Analyzer"
   git branch -M main
   git remote add origin https://github.com/KULLANICI_ADINIZ/ps-comment-analyser.git
   git push -u origin main
   ```
   
   **Not**: `KULLANICI_ADINIZ` yerine GitHub kullanıcı adınızı yazın.

#### Adım 2: Vercel'e Deploy

1. **Vercel'e gidin**: [vercel.com](https://vercel.com)

2. **"Sign Up"** tıklayın ve GitHub hesabınızla giriş yapın

3. **"Add New Project"** butonuna tıklayın

4. **GitHub repository'nizi seçin** (`ps-comment-analyser`)

5. **Project Settings**:
   - Framework Preset: **Next.js** (otomatik algılanır)
   - Root Directory: **./** (boş bırakın)
   - Build Command: `npm run build` (otomatik)
   - Output Directory: `.next` (otomatik)
   - Install Command: `npm install` (otomatik)

6. **Environment Variables ekleyin**:
   - Name: `OPENAI_API_KEY`
   - Value: OpenAI API key'iniz (sk-... ile başlayan)
   - "Add" tıklayın

7. **"Deploy"** butonuna tıklayın

8. **🎉 Tamamlandı!** 
   - Deploy işlemi 2-3 dakika sürecek
   - Size bir URL verilecek: `https://ps-comment-analyser.vercel.app` (veya özel isim)
   - Bu linki arkadaşlarınızla paylaşabilirsiniz!

### Yöntem 2: Vercel CLI ile (Alternatif)

Eğer terminal kullanmayı tercih ediyorsanız:

1. **Vercel CLI'yi yükleyin**:
   ```bash
   npm install -g vercel
   ```

2. **Vercel'e giriş yapın**:
   ```bash
   vercel login
   ```

3. **Projeyi deploy edin**:
   ```bash
   vercel
   ```
   
   Sorular sorulacak:
   - Set up and deploy? → **Y**
   - Which scope? → Hesabınızı seçin
   - Link to existing project? → **N**
   - Project name? → `ps-comment-analyser`
   - Directory? → **.** (nokta)

4. **Environment Variable ekleyin**:
   ```bash
   vercel env add OPENAI_API_KEY
   ```
   API key'inizi girin.

5. **Production'a deploy edin**:
   ```bash
   vercel --prod
   ```

6. **Web sitesi linkiniz hazır!**

## 🔧 Önemli Ayarlar

### Environment Variables (Vercel Dashboard'da)

Vercel dashboard'unda **Settings → Environment Variables** bölümünden ekleyin:

- **OPENAI_API_KEY**: `sk-...` (OpenAI API key'iniz)
- **Production, Preview, Development** için tümünü seçin

### Custom Domain (Opsiyonel)

1. Vercel dashboard'unda **Settings → Domains**
2. Kendi domain'inizi ekleyin (örn: `analiz.fineria.ai`)
3. DNS ayarlarını yapın (Vercel size talimat verecek)

## 📱 Paylaşım

Deploy tamamlandıktan sonra:

- **Web sitesi linki**: `https://ps-comment-analyser.vercel.app`
- Bu linki arkadaşlarınızla paylaşın
- Herkes bu link üzerinden uygulamayı kullanabilir

## 🔄 Otomatik Güncelleme

GitHub'a her push yaptığınızda Vercel otomatik olarak:
- Yeni versiyonu deploy eder
- Web sitesini günceller
- Arkadaşlarınız her zaman en güncel versiyonu görür

## 💰 Maliyet

- **Vercel**: Ücretsiz plan yeterli (sınırsız deploy, 100GB bandwidth)
- **OpenAI API**: Kullanım başına ücret (GPT-4o-mini çok ucuz)

## 🆘 Sorun Giderme

### Build Hatası

Eğer build hatası alırsanız:
1. Vercel dashboard'unda **Deployments** sekmesine gidin
2. Hatalı deployment'ı tıklayın
3. Logları kontrol edin
4. Genellikle environment variable eksikliği olur

### API Key Hatası

Eğer "OpenAI API key bulunamadı" hatası alırsanız:
1. Vercel dashboard → Settings → Environment Variables
2. `OPENAI_API_KEY` ekli olduğundan emin olun
3. Tüm ortamlar için (Production, Preview, Development) seçili olmalı
4. Redeploy edin

## 📞 Yardım

Sorun yaşarsanız:
- Vercel dokümantasyonu: [vercel.com/docs](https://vercel.com/docs)
- Next.js deployment: [nextjs.org/docs/deployment](https://nextjs.org/docs/deployment)

