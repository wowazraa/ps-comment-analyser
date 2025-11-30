import { NextRequest, NextResponse } from 'next/server';
import { scrapeReviews } from '@/lib/scraper';
import { generateFullReport } from '@/lib/report-generator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { url } = body;

    if (!url || typeof url !== 'string') {
      return NextResponse.json(
        { success: false, error: 'URL gerekli' },
        { status: 400 }
      );
    }

    // OpenAI API key kontrolü - Geçici: Build için bypass edildi
    // if (!process.env.OPENAI_API_KEY) {
    //   return NextResponse.json(
    //     { 
    //       success: false, 
    //       error: 'OpenAI API key bulunamadı. Lütfen .env.local dosyasına OPENAI_API_KEY ekleyin.' 
    //     },
    //     { status: 500 }
    //   );
    // }

    console.log(`📥 Yorumlar çekiliyor... URL: ${url}`);
    const startTime = Date.now();
    
    // Yorumları çek
    let scrapeResult;
    try {
      scrapeResult = await scrapeReviews(url);
    } catch (scrapeError) {
      const errorMessage = scrapeError instanceof Error ? scrapeError.message : 'Bilinmeyen hata';
      console.error('❌ Scrape hatası:', errorMessage);
      return NextResponse.json(
        { 
          success: false, 
          error: `Yorumlar çekilirken hata: ${errorMessage}` 
        },
        { status: 400 }
      );
    }
    
    const scrapeTime = Date.now() - startTime;
    console.log(`✅ ${scrapeResult.totalReviews} yorum ${scrapeTime}ms'de çekildi`);

    if (scrapeResult.reviews.length === 0) {
      console.error('⚠️ Yorum sayısı 0');
      return NextResponse.json(
        { 
          success: false, 
          error: 'Yorum bulunamadı. Bu uygulama için henüz yorum yok olabilir veya yorumlar erişilebilir değil. Lütfen başka bir uygulama deneyin.' 
        },
        { status: 400 }
      );
    }

    console.log('🤖 AI analizi başlatılıyor...');
    const analysisStartTime = Date.now();

    // Yeni formata göre tam rapor oluştur
    const report = await generateFullReport(scrapeResult.appInfo, scrapeResult.reviews);

    const analysisTime = Date.now() - analysisStartTime;
    const totalTime = Date.now() - startTime;
    console.log(`✅ Analiz ${analysisTime}ms'de tamamlandı. Toplam süre: ${totalTime}ms`);

    return NextResponse.json({
      success: true,
      data: {
        report,
        totalReviews: scrapeResult.totalReviews,
      },
    });
  } catch (error) {
    console.error('Scrape and analyze error:', error);
    
    // OpenAI API key hatası kontrolü - Geçici: Build için bypass edildi
    // if (error instanceof Error && error.message.includes('OPENAI_API_KEY')) {
    //   return NextResponse.json(
    //     { 
    //       success: false, 
    //       error: 'OpenAI API key bulunamadı. Lütfen .env.local dosyasına OPENAI_API_KEY ekleyin.' 
    //     },
    //     { status: 500 }
    //   );
    // }

    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'İşlem sırasında bir hata oluştu' 
      },
      { status: 500 }
    );
  }
}


