import { NextRequest, NextResponse } from 'next/server';
import { analyzeReviews, analyzeReviewsWithAI } from '@/lib/analyzer';
import { Review } from '@/lib/types';
import { z } from 'zod';

const analyzeSchema = z.object({
  reviews: z.array(z.object({
    id: z.string(),
    userName: z.string(),
    rating: z.number().min(1).max(5),
    text: z.string(),
    date: z.string().or(z.date()),
    helpfulCount: z.number().optional(),
    appVersion: z.string().optional(),
  })),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { reviews } = analyzeSchema.parse(body);

    // Date string'lerini Date objelerine çevir
    const formattedReviews: Review[] = reviews.map(review => ({
      ...review,
      date: typeof review.date === 'string' ? new Date(review.date) : review.date,
    }));

    // OpenAI ile analiz yap (eğer API key varsa)
    const useAI = !!process.env.OPENAI_API_KEY;
    const analysis = useAI 
      ? await analyzeReviewsWithAI(formattedReviews)
      : analyzeReviews(formattedReviews);

    return NextResponse.json({
      success: true,
      analysis,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: error.errors[0].message },
        { status: 400 }
      );
    }

    console.error('Analyze error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Analiz yapılırken bir hata oluştu' 
      },
      { status: 500 }
    );
  }
}


