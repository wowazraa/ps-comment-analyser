'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AnalysisReport } from '@/lib/report-types';
import { ReportHeader } from '@/components/report/ReportHeader';
import { SentimentAnalysis } from '@/components/report/SentimentAnalysis';
import { AnalysisSummary } from '@/components/report/AnalysisSummary';
import { CommonThemes } from '@/components/report/CommonThemes';
import { WordCloudSection } from '@/components/report/WordCloudSection';
import { ImportantWords } from '@/components/report/ImportantWords';
import { TopMoments } from '@/components/report/TopMoments';
import { AudienceLikes } from '@/components/report/AudienceLikes';
import { AudienceDislikes } from '@/components/report/AudienceDislikes';
import { TopComments } from '@/components/report/TopComments';
import { ActionableSuggestions } from '@/components/report/ActionableSuggestions';
import { AdditionalInsights } from '@/components/report/AdditionalInsights';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { PDFExportButton } from '@/components/report/PDFExportButton';

export default function AnalysisPage() {
  const params = useParams();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [report, setReport] = useState<AnalysisReport | null>(null);

  useEffect(() => {
    const analysisId = params.id as string;
    const stored = sessionStorage.getItem(`analysis-${analysisId}`);
    
    if (stored) {
      try {
        const data = JSON.parse(stored);
        if (data.report) {
          setReport(data.report);
        } else {
          // Eski format - convert et
          toast.error('Eski format rapor. Lütfen yeniden analiz edin.');
          router.push('/');
        }
        setLoading(false);
      } catch (error) {
        console.error('Veri parse hatası:', error);
        toast.error('Analiz verisi yüklenemedi');
        router.push('/');
      }
    } else {
      toast.error('Analiz bulunamadı');
      router.push('/');
    }
  }, [params.id, router]);

  const handleReAnalyze = () => {
    toast.info('Yeniden analiz başlatılıyor...');
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-indigo-600 mx-auto mb-4" />
          <p className="text-gray-600">Rapor yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Rapor bulunamadı</h1>
          <button
            onClick={() => router.push('/')}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
          >
            Ana Sayfaya Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div id="report-content" className="report-content">
        <div className="mb-6">
          <ReportHeader
            appInfo={{
              name: report.appInfo.name,
              developer: report.appInfo.developer,
              platform: report.appInfo.platform === 'playstore' ? 'play-store' : 'app-store',
              icon: report.appInfo.icon,
              rating: 0,
            }}
            analyzedAt={new Date(report.appInfo.analyzedAt)}
            onReAnalyze={handleReAnalyze}
          />
        </div>
        
        <div className="container mx-auto px-4 mb-6">
          <PDFExportButton report={report} />
        </div>

        <div className="container mx-auto px-4 py-8 space-y-8">
          <SentimentAnalysis sentiment={report.sentiment} />
          <AnalysisSummary summary={report.summary} />
          <CommonThemes themes={report.themes} />
          <WordCloudSection wordCloud={report.wordCloud} />
          <ImportantWords words={report.importantWords} />
          <TopMoments moments={report.topMoments} />
          <AudienceLikes likes={report.likes} />
          <AudienceDislikes dislikes={report.dislikes} />
          <TopComments comments={report.topComments} />
          <ActionableSuggestions suggestions={report.suggestions} />
          <AdditionalInsights insights={report.insights} />
        </div>
      </div>
    </div>
  );
}
