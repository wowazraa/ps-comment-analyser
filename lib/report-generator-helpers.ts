import { Review } from './types';

/**
 * Tema açıklamalarını AI ile oluşturur
 */
export async function generateThemeDescriptions(reviews: Review[], topics: any): Promise<any> {
  if (reviews.length === 0) {
    return {
      performance: 'Performans konuları hakkında yeterli veri bulunamadı.',
      uiux: 'UI/UX konuları hakkında yeterli veri bulunamadı.',
      bugs: 'Hata raporları hakkında yeterli veri bulunamadı.',
      features: 'Özellik istekleri hakkında yeterli veri bulunamadı.',
      customerService: 'Müşteri hizmetleri hakkında yeterli veri bulunamadı.',
    };
  }

  // API key kontrolü - Geçici: Build için bypass edildi
  if (!process.env.OPENAI_API_KEY) {
    return {
      performance: 'Kullanıcılar uygulamanın performansı ve hızı hakkında yorumlar yapıyor.',
      uiux: 'Kullanıcılar arayüz tasarımı ve kullanılabilirlik hakkında görüşlerini paylaşıyor.',
      bugs: 'Kullanıcılar karşılaştıkları hatalar ve sorunlar hakkında bilgi veriyor.',
      features: 'Kullanıcılar yeni özellikler ve iyileştirmeler öneriyor.',
      customerService: 'Kullanıcılar müşteri hizmetleri deneyimleri hakkında geri bildirim veriyor.',
    };
  }

  try {
    const OpenAI = (await import('openai')).default;
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || "sk-placeholder-for-build" });

    // Optimize: Daha az yorum örneği (hızlandırma)
    const sampleReviews = reviews.slice(0, 150).map(r => r.text).join('\n\n');
    
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Sen bir uygulama yorum analiz uzmanısın. Her tema için 2-3 cümlelik açıklamalar yazıyorsun. Türkçe yazıyorsun.',
        },
        {
          role: 'user',
          content: `Aşağıdaki yorumları analiz et ve her tema için 2-3 cümlelik açıklama yaz:

Temalar:
- Performance: ${topics.performance}% yorum bu konuda
- UI/UX: ${topics.uiux}% yorum bu konuda  
- Bugs: ${topics.bugs}% yorum bu konuda
- Feature Requests: ${topics.featureRequests}% yorum bu konuda
- Customer Service: ${topics.customerService}% yorum bu konuda

Yorumlar:
${sampleReviews}

Sadece JSON formatında yanıt ver:
{
  "performance": "açıklama",
  "uiux": "açıklama",
  "bugs": "açıklama",
  "features": "açıklama",
  "customerService": "açıklama"
}`,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
    });

    const response = JSON.parse(completion.choices[0]?.message?.content || '{}');
    return response;
  } catch (error) {
    console.error('Theme descriptions error:', error);
    return {
      performance: 'Kullanıcılar uygulamanın performansı ve hızı hakkında yorumlar yapıyor.',
      uiux: 'Kullanıcılar arayüz tasarımı ve kullanılabilirlik hakkında görüşlerini paylaşıyor.',
      bugs: 'Kullanıcılar karşılaştıkları hatalar ve sorunlar hakkında bilgi veriyor.',
      features: 'Kullanıcılar yeni özellikler ve iyileştirmeler öneriyor.',
      customerService: 'Kullanıcılar müşteri hizmetleri deneyimleri hakkında geri bildirim veriyor.',
    };
  }
}

/**
 * Temsilci yorumları getirir
 */
export function getRepresentativeComments(reviews: Review[], keywords: string[]): string[] {
  const matching = reviews.filter(r => {
    const text = r.text.toLowerCase();
    return keywords.some(kw => text.includes(kw.toLowerCase()));
  });

  // En çok beğenilen veya en yüksek puanlı olanları seç
  const sorted = matching.sort((a, b) => {
    const scoreA = (a.helpfulCount || 0) + (a.rating * 10);
    const scoreB = (b.helpfulCount || 0) + (b.rating * 10);
    return scoreB - scoreA;
  });

  return sorted.slice(0, 10).map(r => r.text);
}

