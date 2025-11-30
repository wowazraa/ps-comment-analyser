import { NextRequest, NextResponse } from 'next/server';
import { scrapeReviews } from '@/lib/scraper';
import { z } from 'zod';

// Basit in-memory cache (production'da Redis kullanılmalı)
const cache = new Map<string, { data: any; timestamp: number }>();
const CACHE_DURATION = 60 * 60 * 1000; // 1 saat

// Rate limiting için basit bir map (production'da upstash-ratelimit kullanılmalı)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();
const RATE_LIMIT = 10; // 10 istek
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 dakika

const scrapeSchema = z.object({
  url: z.string().url('Geçersiz URL formatı'),
});

export async function POST(request: NextRequest) {
  try {
    // Rate limiting kontrolü
    const ip = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown';
    const now = Date.now();
    const rateLimit = rateLimitMap.get(ip);

    if (rateLimit && rateLimit.resetTime > now) {
      if (rateLimit.count >= RATE_LIMIT) {
        return NextResponse.json(
          { success: false, error: 'Çok fazla istek. Lütfen bir dakika sonra tekrar deneyin.' },
          { status: 429 }
        );
      }
      rateLimit.count++;
    } else {
      rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW });
    }

    const body = await request.json();
    const { url } = scrapeSchema.parse(body);

    // Cache kontrolü
    const cacheKey = `scrape:${url}`;
    const cached = cache.get(cacheKey);
    if (cached && (now - cached.timestamp) < CACHE_DURATION) {
      return NextResponse.json({
        success: true,
        data: cached.data,
        cached: true,
      });
    }

    // Yorumları çek
    const result = await scrapeReviews(url);

    // Cache'e kaydet
    cache.set(cacheKey, { data: result, timestamp: now });

    return NextResponse.json({
      success: true,
      data: result,
      cached: false,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Scrape error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Yorumlar çekilirken bir hata oluştu' 
      },
      { status: 500 }
    );
  }
}


