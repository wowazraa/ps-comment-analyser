# App Review Analyzer

Modern bir uygulama yorum analiz platformu. Play Store ve App Store uygulama linklerini kabul ederek yorumları çeker, analiz eder ve detaylı raporlar sunar.

## Özellikler

- 🎯 Play Store ve App Store uygulama linklerini kabul etme
- 📊 Yorumları çekme ve analiz etme (500+ yorum)
- 🤖 **OpenAI ile gelişmiş AI analizi** (duygu analizi, konu analizi)
- 📈 Detaylı raporlama dashboard'u
- 📄 PDF rapor indirme özelliği
- 🎨 Modern ve responsive tasarım
- 🌙 Dark mode desteği
- ⚡ Hızlı ve optimize edilmiş performans

## Teknoloji Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API Routes
- **AI Analiz**: OpenAI GPT-4o-mini
- **Veri Çekme**: google-play-scraper
- **PDF**: jsPDF, html2canvas
- **Grafik**: recharts
- **Animasyon**: framer-motion
- **Toast Notifications**: sonner

## Kurulum

### Gereksinimler

- Node.js 18+ 
- npm veya yarn
- OpenAI API Key (opsiyonel, AI analiz için)

### Adımlar

1. Projeyi klonlayın veya indirin

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. Environment variables'ı ayarlayın:
   
   Proje kök dizininde `.env.local` dosyası oluşturun:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   **Önemli**: OpenAI API key'inizi buraya ekleyin. Eğer eklemezseniz sistem basit keyword-based analiz kullanacaktır.

4. Geliştirme sunucusunu başlatın:
```bash
npm run dev
```

5. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

### Production Build

```bash
npm run build
npm start
```

## Proje Yapısı

```
/app
  /page.tsx                    # Ana sayfa
  /analysis/[id]/page.tsx      # Analiz sonuç sayfası
  /api
    /scrape/route.ts           # Yorumları çekme API
    /analyze/route.ts          # Analiz yapma API
    /scrape-and-analyze/route.ts  # Birleşik API
  /providers.tsx               # Toast provider
  /globals.css                 # Global stiller
  /layout.tsx                  # Root layout
/components
  /ui                          # shadcn/ui bileşenleri
    /button.tsx
    /card.tsx
    /input.tsx
    /badge.tsx
    /progress.tsx
  /LinkInput.tsx               # URL input bileşeni
  /AnalysisReport.tsx          # Analiz raporu bileşeni
  /PDFExport.tsx               # PDF export bileşeni
/lib
  /scraper.ts                  # Yorum çekme modülü
  /analyzer.ts                 # Basit analiz motoru
  /ai-analyzer.ts              # OpenAI ile AI analiz motoru
  /platform-utils.ts           # Platform tespit utility
  /types.ts                    # TypeScript tipleri
  /utils.ts                    # Yardımcı fonksiyonlar
```

## Kullanım

1. Ana sayfada Play Store uygulama linkini yapıştırın
   - Örnek: `https://play.google.com/store/apps/details?id=com.example.app`
2. Platform otomatik olarak algılanır
3. "Analiz Et" butonuna tıklayın
4. Yorumlar çekilir ve analiz edilir (birkaç saniye sürebilir)
5. Detaylı raporu görüntüleyin:
   - Genel istatistikler
   - Puan dağılımı grafikleri
   - **AI destekli duygu analizi**
   - **AI destekli konu analizi**
   - Trend analizi
6. PDF olarak indirin

## Analiz Özellikleri

### Genel İstatistikler
- Toplam yorum sayısı
- Ortalama puan
- Puan dağılımı (1-5 yıldız)
- Zaman içinde puan trendi

### AI Duygu Analizi (OpenAI)
- Pozitif yorumlar (%)
- Nötr yorumlar (%)
- Negatif yorumlar (%)
- En sık kullanılan pozitif/negatif kelimeler (AI tarafından tespit edilir)

### AI Konu Analizi (OpenAI)
- Performans şikayetleri
- UI/UX yorumları
- Bug raporları
- Özellik istekleri
- Müşteri hizmetleri yorumları

### Trend Analizi
- Son 30 gün trend
- Versiyon bazlı değişimler
- En çok konuşulan konular

## OpenAI API Kullanımı

Sistem, OpenAI API key'i varsa otomatik olarak AI analiz kullanır. Eğer API key yoksa, basit keyword-based analiz kullanılır.

**AI Analiz Avantajları:**
- Daha doğru duygu analizi
- Daha detaylı konu kategorizasyonu
- Bağlamı anlayan analiz
- Daha zengin kelime analizi

**Maliyet:** OpenAI API kullanımı ücretlidir. GPT-4o-mini modeli kullanıldığı için maliyet düşüktür (~$0.15 per 1M input tokens).

## Notlar

- **App Store Desteği**: App Store scraper henüz tam olarak implement edilmemiştir. Şu anda sadece Play Store yorumları desteklenmektedir.
- **Rate Limiting**: API'de basit bir rate limiting mekanizması vardır (10 istek/dakika). Production'da Upstash Redis kullanılması önerilir.
- **Caching**: Aynı uygulama 1 saat içinde tekrar çekilmez (cache mekanizması).
- **OpenAI API**: API key yoksa sistem otomatik olarak basit analiz moduna geçer.

## Geliştirme

### Linting
```bash
npm run lint
```

### Type Checking
```bash
npx tsc --noEmit
```

## Deployment (Web Sitesi Olarak Yayınlama)

### Vercel ile Deploy (Önerilen - Ücretsiz)

Vercel, Next.js için en uygun hosting platformudur ve ücretsiz plan sunar.

#### Yöntem 1: Vercel CLI ile (Hızlı)

1. **Vercel CLI'yi yükleyin** (eğer yoksa):
   ```bash
   npm i -g vercel
   ```

2. **Vercel'e giriş yapın**:
   ```bash
   vercel login
   ```

3. **Projeyi deploy edin**:
   ```bash
   vercel
   ```
   
   İlk deploy'da sorular sorulacak:
   - Set up and deploy? → **Y**
   - Which scope? → Hesabınızı seçin
   - Link to existing project? → **N** (yeni proje)
   - Project name? → Proje adınız (örn: `ps-comment-analyser`)
   - Directory? → **.** (mevcut dizin)
   - Override settings? → **N**

4. **Environment Variable ekleyin**:
   ```bash
   vercel env add OPENAI_API_KEY
   ```
   API key'inizi girin.

5. **Production'a deploy edin**:
   ```bash
   vercel --prod
   ```

6. **Web sitesi linkiniz hazır!** Vercel size bir URL verecek (örn: `https://ps-comment-analyser.vercel.app`)

#### Yöntem 2: GitHub + Vercel (Otomatik Deploy)

1. **Projeyi GitHub'a push edin**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/kullaniciadi/ps-comment-analyser.git
   git push -u origin main
   ```

2. **Vercel'e gidin**: [vercel.com](https://vercel.com)

3. **"Add New Project"** tıklayın

4. **GitHub repository'nizi seçin**

5. **Environment Variables ekleyin**:
   - `OPENAI_API_KEY`: OpenAI API key'iniz

6. **Deploy** butonuna tıklayın

7. **Web sitesi linkiniz hazır!** Her push'ta otomatik deploy olur.

### Environment Variables (Vercel'de)

Vercel dashboard'unda veya CLI ile ekleyin:
- `OPENAI_API_KEY`: OpenAI API key'iniz (gerekli)

### Önemli Notlar

- **Ücretsiz Plan**: Vercel ücretsiz planında yeterli kaynak sunar
- **Custom Domain**: İsterseniz kendi domain'inizi ekleyebilirsiniz
- **Otomatik HTTPS**: SSL sertifikası otomatik eklenir
- **Global CDN**: Dünya çapında hızlı erişim

### Diğer Platformlar

Next.js 14 standart build komutlarını kullanır. Herhangi bir Node.js hosting platformunda çalışır:
- **Netlify**: GitHub entegrasyonu ile
- **Railway**: Kolay deploy
- **Render**: Ücretsiz plan mevcut

## Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add some amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## Lisans

MIT License

## Destek

Sorularınız için issue açabilirsiniz.
