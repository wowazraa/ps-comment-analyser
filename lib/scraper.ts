import gplay from 'google-play-scraper';
import { AppInfo, Platform, Review, ScrapeResult } from './types';
import { detectPlatform } from './platform-utils';

// Bu dosya sadece server-side'da kullanılmalı (API routes)
// Client-side için lib/platform-utils.ts kullanın

/**
 * Play Store URL'inden app ID çıkarır
 */
function extractPlayStoreAppId(url: string): string | null {
  const match = url.match(/id=([^&]+)/);
  if (match) {
    return match[1];
  }
  // Alternatif format: play.google.com/store/apps/details?id=...
  const altMatch = url.match(/\/store\/apps\/details\?id=([^&\/]+)/);
  return altMatch ? altMatch[1] : null;
}

/**
 * App Store URL'inden app ID çıkarır
 */
function extractAppStoreAppId(url: string): string | null {
  const match = url.match(/id(\d+)/);
  return match ? match[1] : null;
}

/**
 * Play Store yorumlarını çeker
 */
async function scrapePlayStoreReviews(url: string): Promise<ScrapeResult> {
  const appId = extractPlayStoreAppId(url);
  if (!appId) {
    throw new Error('Geçersiz Play Store URL\'si. App ID bulunamadı.');
  }

  console.log(`🔍 App ID çıkarıldı: ${appId}`);

  try {
    // Uygulama bilgilerini çek
    console.log(`📱 Uygulama bilgileri çekiliyor: ${appId}`);
    const appInfo = await gplay.app({ appId });
    
    const appInfoData: AppInfo = {
      name: appInfo.title,
      icon: appInfo.icon,
      developer: appInfo.developer,
      rating: appInfo.score || 0,
      platform: 'play-store',
    };

    console.log(`✅ Uygulama bulundu: ${appInfoData.name}`);

    // Yorumları çek (pagination ile) - 10,000 en popüler yorum
    const allReviews: Review[] = [];
    const seenIds = new Set<string>(); // Duplicate kontrolü
    const reviewsPerPage = 200; // Sayfa boyutu
    const targetReviews = 10000; // Hedef: 10,000 yorum
    const maxPages = 200; // Maksimum 200 sayfa (40,000 yorum için yeterli alan)
    
    // En popüler yorumlar için HELPFULNESS sort kullan
    // Tüm sort seçeneklerini kullanarak maksimum yorum çek
    const sortOptions = [gplay.sort.HELPFULNESS, gplay.sort.RATING, gplay.sort.NEWEST];
    let currentSortIndex = 0;
    
    let nextPaginationToken: string | undefined = undefined;
    let totalPagesAttempted = 0; // Tüm sort seçenekleri için toplam sayfa sayısı
    let page = 0;
    let consecutiveEmptyPages = 0;
    const maxConsecutiveEmpty = 15; // 15 boş sayfa sonra sort değiştir (daha toleranslı)

    console.log(`📥 Yorumlar çekilmeye başlanıyor... Hedef: ${targetReviews} yorum`);

    while (allReviews.length < targetReviews && totalPagesAttempted < maxPages) {
      try {
        // Eğer çok fazla boş sayfa geldiyse, sort seçeneğini değiştir
        if (consecutiveEmptyPages >= 2 && currentSortIndex < sortOptions.length - 1) {
          currentSortIndex++;
          consecutiveEmptyPages = 0;
          nextPaginationToken = undefined; // Reset pagination
          page = 0; // Reset page counter
          console.log(`🔄 Sort seçeneği değiştiriliyor: ${sortOptions[currentSortIndex]}`);
        }

        const reviewsOptions: any = {
          appId,
          sort: sortOptions[currentSortIndex],
          num: reviewsPerPage,
        };
        
        // Pagination token varsa ekle
        if (nextPaginationToken) {
          reviewsOptions.nextToken = nextPaginationToken;
        }
        
        console.log(`📄 Sayfa ${page + 1} çekiliyor... (Sort: ${sortOptions[currentSortIndex]}, Token: ${nextPaginationToken ? 'var' : 'yok'})`);
        const reviewsResponse = await gplay.reviews(reviewsOptions);

        // google-play-scraper reviews() fonksiyonu direkt array döndürür
        // Ama bazen obje de dönebilir, kontrol edelim
        let reviews: any[] = [];
        if (Array.isArray(reviewsResponse)) {
          reviews = reviewsResponse;
        } else if (reviewsResponse && typeof reviewsResponse === 'object') {
          // Obje döndüyse, data property'sini kontrol et
          if (Array.isArray((reviewsResponse as any).data)) {
            reviews = (reviewsResponse as any).data;
          } else if (Array.isArray((reviewsResponse as any).reviews)) {
            reviews = (reviewsResponse as any).reviews;
          } else {
            console.log(`⚠️ Beklenmeyen format:`, typeof reviewsResponse, Object.keys(reviewsResponse || {}));
            reviews = [];
          }
        }

        console.log(`📊 Sayfa ${page + 1} sonucu: ${reviews.length} yorum (Type: ${Array.isArray(reviews) ? 'array' : typeof reviews})`);

        if (!reviews || reviews.length === 0) {
          console.log(`⚠️ Sayfa ${page + 1} boş, sonraki sayfaya geçiliyor...`);
          consecutiveEmptyPages++;
          page++;
          continue;
        }

        consecutiveEmptyPages = 0; // Reset counter

        // Duplicate kontrolü ile yorumları ekle (daha iyi duplicate detection)
        const newReviews: Review[] = [];
        reviews.forEach((review: any) => {
          // Daha iyi duplicate detection: ID, text hash, veya kombinasyon
          const reviewId = review.id || 
            `${appId}-${review.userName || 'anon'}-${review.date || Date.now()}`;
          
          // Text hash'i de kontrol et (aynı text = duplicate)
          const textHash = review.text ? review.text.trim().substring(0, 50) : '';
          const uniqueKey = `${reviewId}-${textHash}`;
          
          if (!seenIds.has(uniqueKey) && review.text && review.text.trim().length > 0) {
            seenIds.add(uniqueKey);
            newReviews.push({
              id: reviewId,
              userName: review.userName || 'Anonim',
              rating: review.score || 0,
              text: review.text.trim(),
              date: new Date(review.date || Date.now()),
              helpfulCount: review.thumbsUp || 0,
              appVersion: review.version || undefined,
            });
          }
        });

        if (newReviews.length > 0) {
          allReviews.push(...newReviews);
          const progress = Math.round((allReviews.length / targetReviews) * 100);
          console.log(`✅ Sayfa ${page + 1}: ${newReviews.length} yeni benzersiz yorum eklendi. Toplam: ${allReviews.length} / ${targetReviews} (${progress}%)`);
        } else {
          console.log(`⚠️ Sayfa ${page + 1}: Tüm yorumlar duplicate veya boş. Toplam benzersiz: ${allReviews.length}`);
        }

        // Next pagination token'ı al
        // Token response objesinde olabilir
        if (reviewsResponse && typeof reviewsResponse === 'object' && !Array.isArray(reviewsResponse)) {
          nextPaginationToken = (reviewsResponse as any).nextPaginationToken || (reviewsResponse as any).nextToken;
        }

        // Sadece hedef yorum sayısına ulaşıldıysa veya pagination token yoksa dur
        if (allReviews.length >= targetReviews) {
          console.log(`🏁 Hedef yorum sayısına ulaşıldı: ${allReviews.length} yorum`);
          break;
        }

        // Pagination token yoksa ve yorumlar azsa, sort değiştir veya dur
        if (!nextPaginationToken) {
          if (reviews.length === 0) {
            consecutiveEmptyPages++;
            if (consecutiveEmptyPages >= maxConsecutiveEmpty) {
              if (currentSortIndex < sortOptions.length - 1) {
                currentSortIndex++;
                consecutiveEmptyPages = 0;
                nextPaginationToken = undefined;
                page = 0; // Bu sort için sayfa sayacını sıfırla
                console.log(`🔄 Sort seçeneği değiştiriliyor: ${sortOptions[currentSortIndex]}. Şu ana kadar ${allReviews.length} yorum çekildi.`);
                await new Promise(resolve => setTimeout(resolve, 500));
                continue;
              } else {
                console.log(`🏁 Tüm sort seçenekleri denendi. Toplam: ${allReviews.length} yorum`);
                break;
              }
            }
          } else {
            console.log(`⚠️ Pagination token yok ama yorumlar var. Devam ediliyor...`);
          }
        }

        page++;
        totalPagesAttempted++;
        
        // Rate limiting için kısa bekleme (hızlandırıldı)
        await new Promise(resolve => setTimeout(resolve, 300));
      } catch (error) {
        console.error(`❌ Sayfa ${page + 1} çekilirken hata:`, error);
        const errorMessage = error instanceof Error ? error.message : 'Bilinmeyen hata';
        console.error(`Hata detayı: ${errorMessage}`);
        consecutiveEmptyPages++;
        page++;
        totalPagesAttempted++;
        if (totalPagesAttempted >= maxPages) {
          console.log(`⚠️ Maksimum sayfa sayısına ulaşıldı. Toplam: ${allReviews.length} yorum`);
          break;
        }
        await new Promise(resolve => setTimeout(resolve, 500));
      }
    }

    console.log(`✅ Toplam ${allReviews.length} benzersiz yorum çekildi.`);
    console.log(`📊 Hedef: ${targetReviews} yorum | Çekilen: ${allReviews.length} yorum | Başarı Oranı: ${Math.round((allReviews.length / targetReviews) * 100)}%`);

    if (allReviews.length === 0) {
      throw new Error('Yorum bulunamadı. Bu uygulama için henüz yorum yok olabilir veya yorumlar erişilebilir değil.');
    }

    // 10,000 yorum hedefine ulaşılamadıysa uyarı ver
    if (allReviews.length < targetReviews) {
      console.log(`⚠️ Uyarı: Hedef ${targetReviews} yorum, ancak sadece ${allReviews.length} benzersiz yorum çekilebildi.`);
      console.log(`   Bu uygulama için mevcut tüm yorumlar çekilmiş olabilir.`);
    } else {
      console.log(`🎉 Başarılı: ${allReviews.length} benzersiz yorum çekildi (hedef: ${targetReviews})`);
    }

    return {
      appInfo: appInfoData,
      reviews: allReviews,
      totalReviews: allReviews.length,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Bilinmeyen hata';
    console.error(`❌ Play Store yorumları çekilirken hata:`, errorMessage);
    throw new Error(`Play Store yorumları çekilirken hata: ${errorMessage}`);
  }
}

/**
 * App Store yorumlarını çeker
 * Not: app-store-scraper paketi farklı bir API kullanabilir
 */
async function scrapeAppStoreReviews(url: string): Promise<ScrapeResult> {
  const appId = extractAppStoreAppId(url);
  if (!appId) {
    throw new Error('Geçersiz App Store URL\'si. App ID bulunamadı.');
  }

  // App Store scraper için alternatif yaklaşım
  // Not: app-store-scraper paketi farklı bir yapıya sahip olabilir
  // Bu örnekte temel yapıyı gösteriyoruz
  
  try {
    // Bu kısım app-store-scraper paketinin gerçek API'sine göre güncellenmeli
    // Şimdilik placeholder olarak bırakıyoruz
    throw new Error('App Store scraper henüz tam olarak implement edilmedi. Lütfen Play Store kullanın.');
  } catch (error) {
    throw new Error(`App Store yorumları çekilirken hata: ${error instanceof Error ? error.message : 'Bilinmeyen hata'}`);
  }
}

/**
 * Ana scraper fonksiyonu
 */
export async function scrapeReviews(url: string): Promise<ScrapeResult> {
  const platform = detectPlatform(url);
  
  if (!platform) {
    throw new Error('Geçersiz URL. Lütfen Play Store veya App Store linki girin.');
  }

  if (platform === 'play-store') {
    return await scrapePlayStoreReviews(url);
  } else {
    return await scrapeAppStoreReviews(url);
  }
}


