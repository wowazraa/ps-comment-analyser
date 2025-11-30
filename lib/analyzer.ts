import { Review, AnalysisResult, Statistics, SentimentAnalysis, TopicAnalysis, TrendAnalysis } from './types';

const POSITIVE_WORDS = [
  'harika', 'mükemmel', 'süper', 'beğendim', 'güzel', 'kullanışlı', 
  'memnun', 'başarılı', 'iyi', 'güvenilir', 'sevdim', 'tavsiye', 
  'kaliteli', 'hızlı', 'kolay', 'pratik', 'faydalı', 'öneririm'
];

const NEGATIVE_WORDS = [
  'kötü', 'berbat', 'bug', 'hata', 'çöküyor', 'yavaş', 'sorun', 
  'kırık', 'çalışmıyor', 'kötüleşti', 'beğenmedim', 'iğrenç', 
  'kullanılmaz', 'para tuzağı', 'aldatıcı', 'bozuk'
];

const PERFORMANCE_KEYWORDS = ['yavaş', 'donuyor', 'takılıyor', 'performans', 'hız', 'lag', 'fps', 'ram', 'pil'];
const UIUX_KEYWORDS = ['tasarım', 'arayüz', 'ui', 'ux', 'görünüm', 'renk', 'buton', 'menü', 'navigasyon'];
const BUG_KEYWORDS = ['bug', 'hata', 'çöküyor', 'kırık', 'çalışmıyor', 'bozuk', 'yanlış', 'eksik'];
const FEATURE_KEYWORDS = ['özellik', 'ekle', 'istiyorum', 'olsa', 'keşke', 'tavsiye', 'geliştir'];
const CUSTOMER_SERVICE_KEYWORDS = ['destek', 'müşteri', 'hizmet', 'yanıt', 'yardım', 'iletişim', 'şikayet'];

/**
 * Genel istatistikleri hesaplar
 */
export function calculateStatistics(reviews: Review[]): Statistics {
  if (reviews.length === 0) {
    return {
      totalReviews: 0,
      averageRating: 0,
      ratingDistribution: { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0 },
      ratingTrend: [],
    };
  }

  const totalReviews = reviews.length;
  const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
  const averageRating = sum / totalReviews;

  // Puan dağılımı
  const ratingDistribution = {
    '1': reviews.filter(r => r.rating === 1).length,
    '2': reviews.filter(r => r.rating === 2).length,
    '3': reviews.filter(r => r.rating === 3).length,
    '4': reviews.filter(r => r.rating === 4).length,
    '5': reviews.filter(r => r.rating === 5).length,
  };

  // Zaman içinde puan trendi (günlük)
  const dateMap = new Map<string, { sum: number; count: number }>();
  
  reviews.forEach(review => {
    const dateStr = review.date.toISOString().split('T')[0];
    const existing = dateMap.get(dateStr) || { sum: 0, count: 0 };
    existing.sum += review.rating;
    existing.count += 1;
    dateMap.set(dateStr, existing);
  });

  const ratingTrend = Array.from(dateMap.entries())
    .map(([date, data]) => ({
      date,
      averageRating: data.sum / data.count,
      count: data.count,
    }))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-30); // Son 30 gün

  return {
    totalReviews,
    averageRating: Math.round(averageRating * 10) / 10,
    ratingDistribution,
    ratingTrend,
  };
}

/**
 * Duygu analizi yapar
 */
export function analyzeSentiment(reviews: Review[]): SentimentAnalysis {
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

  const wordCounts = new Map<string, number>();
  let positiveCount = 0;
  let negativeCount = 0;
  let neutralCount = 0;

  reviews.forEach(review => {
    const text = review.text.toLowerCase();
    const words = text.split(/\s+/);
    
    let hasPositive = false;
    let hasNegative = false;

    words.forEach(word => {
      const cleanWord = word.replace(/[^\wğüşıöçĞÜŞİÖÇ]/g, '');
      if (cleanWord.length > 2) {
        wordCounts.set(cleanWord, (wordCounts.get(cleanWord) || 0) + 1);
      }

      if (POSITIVE_WORDS.some(pw => text.includes(pw))) {
        hasPositive = true;
      }
      if (NEGATIVE_WORDS.some(nw => text.includes(nw))) {
        hasNegative = true;
      }
    });

    // Rating'e göre de duygu belirleme
    if (review.rating >= 4) {
      positiveCount++;
    } else if (review.rating <= 2) {
      negativeCount++;
    } else {
      neutralCount++;
    }

    // Metin analizi ile çakışma varsa güncelle
    if (hasPositive && !hasNegative) {
      positiveCount++;
      negativeCount = Math.max(0, negativeCount - 1);
    } else if (hasNegative && !hasPositive) {
      negativeCount++;
      positiveCount = Math.max(0, positiveCount - 1);
    }
  });

  const total = reviews.length;
  const positive = Math.round((positiveCount / total) * 100);
  const negative = Math.round((negativeCount / total) * 100);
  const neutral = 100 - positive - negative;

  // En sık kullanılan pozitif/negatif kelimeler
  const positiveWords = Array.from(wordCounts.entries())
    .filter(([word]) => POSITIVE_WORDS.some(pw => word.includes(pw.toLowerCase())))
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  const negativeWords = Array.from(wordCounts.entries())
    .filter(([word]) => NEGATIVE_WORDS.some(nw => word.includes(nw.toLowerCase())))
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  return {
    positive,
    neutral,
    negative,
    positiveWords,
    negativeWords,
    positivePhrases: [],
    negativePhrases: [],
  };
}

/**
 * Konu analizi yapar
 */
export function analyzeTopics(reviews: Review[]): TopicAnalysis {
  if (reviews.length === 0) {
    return {
      performance: 0,
      uiux: 0,
      bugs: 0,
      featureRequests: 0,
      customerService: 0,
    };
  }

  let performance = 0;
  let uiux = 0;
  let bugs = 0;
  let featureRequests = 0;
  let customerService = 0;

  reviews.forEach(review => {
    const text = review.text.toLowerCase();
    
    if (PERFORMANCE_KEYWORDS.some(kw => text.includes(kw))) {
      performance++;
    }
    if (UIUX_KEYWORDS.some(kw => text.includes(kw))) {
      uiux++;
    }
    if (BUG_KEYWORDS.some(kw => text.includes(kw))) {
      bugs++;
    }
    if (FEATURE_KEYWORDS.some(kw => text.includes(kw))) {
      featureRequests++;
    }
    if (CUSTOMER_SERVICE_KEYWORDS.some(kw => text.includes(kw))) {
      customerService++;
    }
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

/**
 * Trend analizi yapar
 */
export function analyzeTrends(reviews: Review[]): TrendAnalysis {
  if (reviews.length === 0) {
    return {
      last30Days: [],
      versionChanges: [],
      topTopics: [],
    };
  }

  // Son 30 gün trendi
  const last30Days = new Map<string, { positive: number; neutral: number; negative: number }>();
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  reviews
    .filter(r => r.date >= thirtyDaysAgo)
    .forEach(review => {
      const dateStr = review.date.toISOString().split('T')[0];
      const existing = last30Days.get(dateStr) || { positive: 0, neutral: 0, negative: 0 };
      
      if (review.rating >= 4) {
        existing.positive++;
      } else if (review.rating <= 2) {
        existing.negative++;
      } else {
        existing.neutral++;
      }
      
      last30Days.set(dateStr, existing);
    });

  // Versiyon bazlı değişimler
  const versionMap = new Map<string, { sum: number; count: number }>();
  reviews.forEach(review => {
    if (review.appVersion) {
      const existing = versionMap.get(review.appVersion) || { sum: 0, count: 0 };
      existing.sum += review.rating;
      existing.count += 1;
      versionMap.set(review.appVersion, existing);
    }
  });

  // En çok konuşulan konular
  const topicCounts = new Map<string, number>();
  reviews.forEach(review => {
    const text = review.text.toLowerCase();
    const allKeywords = [
      ...PERFORMANCE_KEYWORDS,
      ...UIUX_KEYWORDS,
      ...BUG_KEYWORDS,
      ...FEATURE_KEYWORDS,
      ...CUSTOMER_SERVICE_KEYWORDS,
    ];
    
    allKeywords.forEach(keyword => {
      if (text.includes(keyword)) {
        topicCounts.set(keyword, (topicCounts.get(keyword) || 0) + 1);
      }
    });
  });

  return {
    last30Days: Array.from(last30Days.entries())
      .map(([date, data]) => ({ date, ...data }))
      .sort((a, b) => a.date.localeCompare(b.date)),
    versionChanges: Array.from(versionMap.entries())
      .map(([version, data]) => ({
        version,
        averageRating: Math.round((data.sum / data.count) * 10) / 10,
        reviewCount: data.count,
      }))
      .sort((a, b) => b.reviewCount - a.reviewCount)
      .slice(0, 10),
    topTopics: Array.from(topicCounts.entries())
      .map(([topic, count]) => ({ topic, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10),
  };
}

/**
 * Tüm analizleri birleştirir (basit analiz)
 */
export function analyzeReviews(reviews: Review[]): AnalysisResult {
  return {
    statistics: calculateStatistics(reviews),
    sentiment: analyzeSentiment(reviews),
    topics: analyzeTopics(reviews),
    trends: analyzeTrends(reviews),
  };
}

/**
 * OpenAI ile gelişmiş analiz yapar
 */
export async function analyzeReviewsWithAI(reviews: Review[]): Promise<AnalysisResult> {
  const { analyzeSentimentWithAI, analyzeTopicsWithAI } = await import('./ai-analyzer');
  
  const [sentiment, topics] = await Promise.all([
    analyzeSentimentWithAI(reviews),
    analyzeTopicsWithAI(reviews),
  ]);

  return {
    statistics: calculateStatistics(reviews),
    sentiment,
    topics,
    trends: analyzeTrends(reviews),
  };
}


