# 🚀 Hızlı Deploy Rehberi (5 Dakika)

## Adım 1: GitHub Repository Oluşturun

1. [github.com/new](https://github.com/new) adresine gidin
2. Repository adı: `ps-comment-analyser`
3. Public veya Private seçin
4. **"Create repository"** tıklayın

## Adım 2: GitHub'a Push Edin

PowerShell'de şu komutları çalıştırın (GitHub kullanıcı adınızı yazın):

```powershell
git remote add origin https://github.com/KULLANICI_ADINIZ/ps-comment-analyser.git
git push -u origin main
```

**Örnek**: Eğer GitHub kullanıcı adınız `wowazraa` ise:
```powershell
git remote add origin https://github.com/wowazraa/ps-comment-analyser.git
git push -u origin main
```

## Adım 3: Vercel'e Deploy Edin

1. [vercel.com](https://vercel.com) adresine gidin
2. **"Sign Up"** → GitHub ile giriş yapın
3. **"Add New Project"** tıklayın
4. `ps-comment-analyser` repository'sini seçin
5. **Environment Variables** bölümüne gidin:
   - Name: `OPENAI_API_KEY`
   - Value: OpenAI API key'iniz (sk-... ile başlayan)
   - **"Add"** tıklayın
6. **"Deploy"** butonuna tıklayın
7. ⏳ 2-3 dakika bekleyin

## ✅ Tamamlandı!

Vercel size bir web sitesi linki verecek:
- **Örnek**: `https://ps-comment-analyser.vercel.app`
- Bu linki arkadaşlarınızla paylaşabilirsiniz!
- Herkes bu link üzerinden uygulamayı kullanabilir

## 🔄 Otomatik Güncelleme

GitHub'a her push yaptığınızda Vercel otomatik olarak:
- ✅ Yeni versiyonu deploy eder
- ✅ Web sitesini günceller
- ✅ Arkadaşlarınız her zaman en güncel versiyonu görür

## 💡 İpuçları

- **Custom Domain**: İsterseniz kendi domain'inizi ekleyebilirsiniz
- **Ücretsiz**: Vercel ücretsiz plan yeterli
- **HTTPS**: SSL otomatik eklenir
- **Global CDN**: Dünya çapında hızlı erişim

## 🆘 Sorun mu var?

- Build hatası alırsanız: Environment Variable'ları kontrol edin
- API key hatası: Vercel dashboard'da `OPENAI_API_KEY` ekli olduğundan emin olun
- Detaylı rehber: `DEPLOYMENT.md` dosyasına bakın

