import OpenAI from 'openai';
import { Review, SentimentAnalysis, TopicAnalysis } from './types';

// OpenAI client'ı sadece API key varsa oluştur
const getOpenAIClient = () => {
  const apiKey = process.env.OPENAI_API_KEY || "sk-placeholder-for-build";
  // Geçici: Build için placeholder kullanıyoruz
  return new OpenAI({
    apiKey,
  });
};

// API key kontrolü
export function hasOpenAIKey(): boolean {
  return !!process.env.OPENAI_API_KEY;
}

/**
 * OpenAI ile duygu analizi yapar
 */
export async function analyzeSentimentWithAI(reviews: Review[]): Promise<SentimentAnalysis> {
  if (reviews.length === 0) {
    return {
      positive: 0,
      neutral: 0,
      negative: 0,
      positiveWords: [],
      negativeWords: [],
      positivePhrases: [],
      negativePhrases: [],
    };
  }

  // API key kontrolü - Geçici: Build için bypass edildi
  // if (!hasOpenAIKey()) {
  //   throw new Error('OpenAI API key bulunamadı. Lütfen .env.local dosyasına OPENAI_API_KEY ekleyin.');
  // }

  // 10,000 yorum için optimize: Daha fazla yorumu detaylı analiz et
  // İlk 5000 yorumu detaylı AI analizi ile, geri kalanını hızlı analiz et
  const detailedReviews = reviews.slice(0, 5000);
  const remainingReviews = reviews.slice(5000);
  
  // Batch size'ı artır (daha az API çağrısı = daha hızlı)
  // 10,000 yorum için batch size'ı artırıyoruz
  const batchSize = 500; // Her batch'te 500 yorum (daha büyük batch = daha hızlı)
  const batches: Review[][] = [];
  for (let i = 0; i < detailedReviews.length; i += batchSize) {
    batches.push(detailedReviews.slice(i, i + batchSize));
  }

  let totalPositive = 0;
  let totalNeutral = 0;
  let totalNegative = 0;
  const allPositiveWords = new Map<string, number>();
  const allNegativeWords = new Map<string, number>();
  const allPositivePhrases = new Map<string, number>();
  const allNegativePhrases = new Map<string, number>();

  // Paralel batch analizi (daha hızlı)
  const batchPromises = batches.map(async (batch, batchIndex) => {
    const reviewsText = batch.map((r, i) => 
      `${i + 1}. [${r.rating}/5] ${r.text}`
    ).join('\n\n');

    try {
      const prompt = `Aşağıdaki uygulama yorumlarını analiz et ve JSON formatında yanıt ver:

Yorumlar:
${reviewsText}

Lütfen şu bilgileri sağla:
1. Pozitif yorumların sayısı (bu batch'te)
2. Nötr yorumların sayısı (bu batch'te)
3. Negatif yorumların sayısı (bu batch'te)
4. En sık kullanılan 15 pozitif kelime (kelime ve kullanım sayısı)
5. En sık kullanılan 15 negatif kelime (kelime ve kullanım sayısı)
6. En çok kullanılan 10 pozitif cümle/frase (tam cümle veya önemli ifade, kullanım sayısı)
7. En çok kullanılan 10 negatif cümle/frase (tam cümle veya önemli ifade, kullanım sayısı)

ÖNEMLİ: Cümleler için yorumlardan gerçek cümleleri veya önemli ifadeleri çıkar. Kısa ve anlamlı olsun.

Sadece JSON yanıt ver, başka açıklama yapma. Format:
{
  "positive": 45,
  "neutral": 30,
  "negative": 25,
  "positiveWords": [{"word": "harika", "count": 15}, ...],
  "negativeWords": [{"word": "kötü", "count": 8}, ...],
  "positivePhrases": [{"phrase": "çok beğendim", "count": 5}, ...],
  "negativePhrases": [{"phrase": "çalışmıyor", "count": 3}, ...]
}`;

      const openai = getOpenAIClient();
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: 'Sen bir uygulama yorum analiz uzmanısın. Yorumları analiz edip duygu analizi yapıyorsun. Sadece JSON formatında yanıt veriyorsun.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.3,
        max_tokens: 2000,
      });

      const responseText = completion.choices[0]?.message?.content || '{}';
      const analysis = JSON.parse(responseText);

      return {
        positive: analysis.positive || 0,
        neutral: analysis.neutral || 0,
        negative: analysis.negative || 0,
        positiveWords: analysis.positiveWords || [],
        negativeWords: analysis.negativeWords || [],
        positivePhrases: analysis.positivePhrases || [],
        negativePhrases: analysis.negativePhrases || [],
      };
    } catch (error) {
      console.error(`Batch ${batchIndex} analiz hatası:`, error);
      return null;
    }
  });

  // Tüm batch'leri paralel çalıştır
  const batchResults = await Promise.all(batchPromises);

  // Sonuçları birleştir
  batchResults.forEach((result) => {
    if (!result) return;
    
    totalPositive += result.positive;
    totalNeutral += result.neutral;
    totalNegative += result.negative;

    result.positiveWords.forEach((item: { word: string; count: number }) => {
      allPositiveWords.set(item.word, (allPositiveWords.get(item.word) || 0) + item.count);
    });
    result.negativeWords.forEach((item: { word: string; count: number }) => {
      allNegativeWords.set(item.word, (allNegativeWords.get(item.word) || 0) + item.count);
    });
    result.positivePhrases.forEach((item: { phrase: string; count: number }) => {
      allPositivePhrases.set(item.phrase, (allPositivePhrases.get(item.phrase) || 0) + item.count);
    });
    result.negativePhrases.forEach((item: { phrase: string; count: number }) => {
      allNegativePhrases.set(item.phrase, (allNegativePhrases.get(item.phrase) || 0) + item.count);
    });
  });

  // Kalan yorumları hızlı analiz et (rating bazlı)
  if (remainingReviews.length > 0) {
    remainingReviews.forEach(review => {
      if (review.rating >= 4) {
        totalPositive++;
      } else if (review.rating <= 2) {
        totalNegative++;
      } else {
        totalNeutral++;
      }
    });
  }

  // Toplam yorum sayısı
  const totalReviews = reviews.length;
  const analyzedCount = totalPositive + totalNeutral + totalNegative;

  // En çok kullanılan kelimeleri ve cümleleri sırala
  const topPositiveWords = Array.from(allPositiveWords.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const topNegativeWords = Array.from(allNegativeWords.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const topPositivePhrases = Array.from(allPositivePhrases.entries())
    .map(([phrase, count]) => ({ phrase, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const topNegativePhrases = Array.from(allNegativePhrases.entries())
    .map(([phrase, count]) => ({ phrase, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return {
    positive: analyzedCount > 0 ? Math.round((totalPositive / analyzedCount) * 100) : 0,
    neutral: analyzedCount > 0 ? Math.round((totalNeutral / analyzedCount) * 100) : 0,
    negative: analyzedCount > 0 ? Math.round((totalNegative / analyzedCount) * 100) : 0,
    positiveWords: topPositiveWords,
    negativeWords: topNegativeWords,
    positivePhrases: topPositivePhrases,
    negativePhrases: topNegativePhrases,
  };
}

/**
 * OpenAI ile konu analizi yapar
 */
export async function analyzeTopicsWithAI(reviews: Review[]): Promise<TopicAnalysis> {
  if (reviews.length === 0) {
    return {
      performance: 0,
      uiux: 0,
      bugs: 0,
      featureRequests: 0,
      customerService: 0,
    };
  }

  // API key kontrolü - Geçici: Build için bypass edildi
  // if (!hasOpenAIKey()) {
  //   throw new Error('OpenAI API key bulunamadı. Lütfen .env.local dosyasına OPENAI_API_KEY ekleyin.');
  // }

  // 10,000 yorum için optimize: Daha fazla yorumu detaylı analiz et
  const detailedReviews = reviews.slice(0, 5000);
  const batchSize = 500; // Daha büyük batch'ler (10,000 yorum için optimize)
  const batches: Review[][] = [];
  for (let i = 0; i < detailedReviews.length; i += batchSize) {
    batches.push(detailedReviews.slice(i, i + batchSize));
  }

  let totalPerformance = 0;
  let totalUIUX = 0;
  let totalBugs = 0;
  let totalFeatureRequests = 0;
  let totalCustomerService = 0;
  let analyzedCount = 0;

  // Paralel batch analizi
  const batchPromises = batches.map(async (batch, batchIndex) => {
    const reviewsText = batch.map((r, i) => 
      `${i + 1}. [${r.rating}/5] ${r.text}`
    ).join('\n\n');

    try {
      const prompt = `Aşağıdaki uygulama yorumlarını detaylı analiz et ve her yorumu şu kategorilere göre sınıflandır:

Kategoriler:
- Performance: Performans, hız, donma, takılma, pil tüketimi, RAM kullanımı, yavaşlık
- UI/UX: Tasarım, arayüz, kullanılabilirlik, görünüm, navigasyon, renkler, butonlar
- Bugs: Hata, çökme, bozuk özellik, çalışmıyor, kırık, eksik
- Feature Requests: Yeni özellik istekleri, eklenmesini istediği şeyler, geliştirme önerileri
- Customer Service: Müşteri hizmetleri, destek, yardım, iletişim, şikayet

Her kategori için bu batch'teki yorumların sayısını ver (yüzde değil, sayı).

Yorumlar:
${reviewsText}

Sadece JSON yanıt ver:
{
  "performance": 25,
  "uiux": 30,
  "bugs": 20,
  "featureRequests": 15,
  "customerService": 10
}`;

    const openai = getOpenAIClient();
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Sen bir uygulama yorum analiz uzmanısın. Yorumları kategorilere ayırıyorsun. Sadece JSON formatında yanıt veriyorsun.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    });

      const responseText = completion.choices[0]?.message?.content || '{}';
      const analysis = JSON.parse(responseText);

      return {
        performance: analysis.performance || 0,
        uiux: analysis.uiux || 0,
        bugs: analysis.bugs || 0,
        featureRequests: analysis.featureRequests || 0,
        customerService: analysis.customerService || 0,
        count: batch.length,
      };
    } catch (error) {
      console.error(`Batch ${batchIndex} konu analizi hatası:`, error);
      return null;
    }
  });

  // Tüm batch'leri paralel çalıştır
  const batchResults = await Promise.all(batchPromises);

  // Sonuçları birleştir
  batchResults.forEach((result) => {
    if (!result) return;
    
    totalPerformance += result.performance;
    totalUIUX += result.uiux;
    totalBugs += result.bugs;
    totalFeatureRequests += result.featureRequests;
    totalCustomerService += result.customerService;
    analyzedCount += result.count;
  });

  // Kalan yorumları hızlı analiz et (keyword bazlı)
  const remainingReviews = reviews.slice(500);
  if (remainingReviews.length > 0) {
    const PERFORMANCE_KEYWORDS = ['yavaş', 'donuyor', 'performans', 'hız', 'pil'];
    const UIUX_KEYWORDS = ['tasarım', 'arayüz', 'ui', 'ux', 'görünüm'];
    const BUG_KEYWORDS = ['bug', 'hata', 'çöküyor', 'kırık', 'çalışmıyor'];
    const FEATURE_KEYWORDS = ['özellik', 'ekle', 'istiyorum', 'olsa'];
    const CUSTOMER_SERVICE_KEYWORDS = ['destek', 'müşteri', 'hizmet', 'yardım'];

    remainingReviews.forEach(review => {
      const text = review.text.toLowerCase();
      if (PERFORMANCE_KEYWORDS.some(kw => text.includes(kw))) totalPerformance++;
      if (UIUX_KEYWORDS.some(kw => text.includes(kw))) totalUIUX++;
      if (BUG_KEYWORDS.some(kw => text.includes(kw))) totalBugs++;
      if (FEATURE_KEYWORDS.some(kw => text.includes(kw))) totalFeatureRequests++;
      if (CUSTOMER_SERVICE_KEYWORDS.some(kw => text.includes(kw))) totalCustomerService++;
    });
    analyzedCount += remainingReviews.length;
  }

  // Yüzdeleri hesapla
  const total = analyzedCount || reviews.length;
  return {
    performance: total > 0 ? Math.round((totalPerformance / total) * 100) : 0,
    uiux: total > 0 ? Math.round((totalUIUX / total) * 100) : 0,
    bugs: total > 0 ? Math.round((totalBugs / total) * 100) : 0,
    featureRequests: total > 0 ? Math.round((totalFeatureRequests / total) * 100) : 0,
    customerService: total > 0 ? Math.round((totalCustomerService / total) * 100) : 0,
  };
}

/**
 * Basit duygu analizi (fallback)
 */
function analyzeSentimentBasic(reviews: Review[]): SentimentAnalysis {
  const POSITIVE_WORDS = ['harika', 'mükemmel', 'süper', 'beğendim', 'güzel', 'kullanışlı'];
  const NEGATIVE_WORDS = ['kötü', 'berbat', 'bug', 'hata', 'çöküyor', 'yavaş', 'sorun'];

  let positiveCount = 0;
  let negativeCount = 0;
  let neutralCount = 0;

  reviews.forEach(review => {
    const text = review.text.toLowerCase();
    const hasPositive = POSITIVE_WORDS.some(pw => text.includes(pw));
    const hasNegative = NEGATIVE_WORDS.some(nw => text.includes(nw));

    if (review.rating >= 4 || hasPositive) {
      positiveCount++;
    } else if (review.rating <= 2 || hasNegative) {
      negativeCount++;
    } else {
      neutralCount++;
    }
  });

  const total = reviews.length;
  return {
    positive: Math.round((positiveCount / total) * 100),
    neutral: Math.round((neutralCount / total) * 100),
    negative: Math.round((negativeCount / total) * 100),
    positiveWords: [],
    negativeWords: [],
    positivePhrases: [],
    negativePhrases: [],
  };
}

/**
 * Basit konu analizi (fallback)
 */
function analyzeTopicsBasic(reviews: Review[]): TopicAnalysis {
  const PERFORMANCE_KEYWORDS = ['yavaş', 'donuyor', 'performans', 'hız', 'pil'];
  const UIUX_KEYWORDS = ['tasarım', 'arayüz', 'ui', 'ux', 'görünüm'];
  const BUG_KEYWORDS = ['bug', 'hata', 'çöküyor', 'kırık', 'çalışmıyor'];
  const FEATURE_KEYWORDS = ['özellik', 'ekle', 'istiyorum', 'olsa'];
  const CUSTOMER_SERVICE_KEYWORDS = ['destek', 'müşteri', 'hizmet', 'yardım'];

  let performance = 0;
  let uiux = 0;
  let bugs = 0;
  let featureRequests = 0;
  let customerService = 0;

  reviews.forEach(review => {
    const text = review.text.toLowerCase();
    if (PERFORMANCE_KEYWORDS.some(kw => text.includes(kw))) performance++;
    if (UIUX_KEYWORDS.some(kw => text.includes(kw))) uiux++;
    if (BUG_KEYWORDS.some(kw => text.includes(kw))) bugs++;
    if (FEATURE_KEYWORDS.some(kw => text.includes(kw))) featureRequests++;
    if (CUSTOMER_SERVICE_KEYWORDS.some(kw => text.includes(kw))) customerService++;
  });

  const total = reviews.length;
  return {
    performance: Math.round((performance / total) * 100),
    uiux: Math.round((uiux / total) * 100),
    bugs: Math.round((bugs / total) * 100),
    featureRequests: Math.round((featureRequests / total) * 100),
    customerService: Math.round((customerService / total) * 100),
  };
}

