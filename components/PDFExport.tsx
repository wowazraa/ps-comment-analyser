'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { AnalysisResult, AppInfo } from '@/lib/types';
import { Download, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

interface PDFExportProps {
  appInfo: AppInfo;
  analysis: AnalysisResult;
  reportElementId?: string;
}

export function PDFExport({ appInfo, analysis, reportElementId = 'analysis-report' }: PDFExportProps) {
  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      // Sayfa 1: Kapak
      pdf.setFillColor(139, 92, 246); // Mor gradient
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');
      
      pdf.setTextColor(255, 255, 255);
      pdf.setFontSize(32);
      pdf.text('Uygulama Yorum Analizi', pageWidth / 2, 80, { align: 'center' });
      
      pdf.setFontSize(20);
      pdf.text(appInfo.name, pageWidth / 2, 110, { align: 'center' });
      
      pdf.setFontSize(14);
      pdf.text(appInfo.developer, pageWidth / 2, 130, { align: 'center' });
      
      pdf.setFontSize(12);
      const date = new Date().toLocaleDateString('tr-TR');
      pdf.text(`Rapor Tarihi: ${date}`, pageWidth / 2, 200, { align: 'center' });

      // Sayfa 2: Executive Summary
      pdf.addPage();
      pdf.setTextColor(0, 0, 0);
      pdf.setFontSize(20);
      pdf.text('Özet', 20, 30);
      
      pdf.setFontSize(12);
      let yPos = 50;
      pdf.text(`Toplam Yorum: ${analysis.statistics.totalReviews}`, 20, yPos);
      yPos += 10;
      pdf.text(`Ortalama Puan: ${analysis.statistics.averageRating.toFixed(1)}`, 20, yPos);
      yPos += 10;
      pdf.text(`Pozitif Yorumlar: %${analysis.sentiment.positive}`, 20, yPos);
      yPos += 10;
      pdf.text(`Nötr Yorumlar: %${analysis.sentiment.neutral}`, 20, yPos);
      yPos += 10;
      pdf.text(`Negatif Yorumlar: %${analysis.sentiment.negative}`, 20, yPos);

      // Sayfa 3-4: İstatistikler ve Grafikler
      // Not: Grafikleri canvas'a çevirmek için html2canvas kullanılabilir
      // Şimdilik basit metin tabanlı rapor oluşturuyoruz
      
      pdf.addPage();
      pdf.setFontSize(20);
      pdf.text('Detaylı İstatistikler', 20, 30);
      
      pdf.setFontSize(12);
      yPos = 50;
      pdf.text('Puan Dağılımı:', 20, yPos);
      yPos += 10;
      pdf.text(`1 Yıldız: ${analysis.statistics.ratingDistribution['1']}`, 30, yPos);
      yPos += 10;
      pdf.text(`2 Yıldız: ${analysis.statistics.ratingDistribution['2']}`, 30, yPos);
      yPos += 10;
      pdf.text(`3 Yıldız: ${analysis.statistics.ratingDistribution['3']}`, 30, yPos);
      yPos += 10;
      pdf.text(`4 Yıldız: ${analysis.statistics.ratingDistribution['4']}`, 30, yPos);
      yPos += 10;
      pdf.text(`5 Yıldız: ${analysis.statistics.ratingDistribution['5']}`, 30, yPos);

      yPos += 20;
      pdf.text('Konu Analizi:', 20, yPos);
      yPos += 10;
      pdf.text(`Performans: %${analysis.topics.performance}`, 30, yPos);
      yPos += 10;
      pdf.text(`UI/UX: %${analysis.topics.uiux}`, 30, yPos);
      yPos += 10;
      pdf.text(`Bug: %${analysis.topics.bugs}`, 30, yPos);
      yPos += 10;
      pdf.text(`Özellik İsteği: %${analysis.topics.featureRequests}`, 30, yPos);
      yPos += 10;
      pdf.text(`Müşteri Hizmetleri: %${analysis.topics.customerService}`, 30, yPos);

      // Footer her sayfada
      const totalPages = pdf.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        pdf.setPage(i);
        pdf.setFontSize(10);
        pdf.setTextColor(128, 128, 128);
        pdf.text(
          `Sayfa ${i} / ${totalPages}`,
          pageWidth / 2,
          pageHeight - 10,
          { align: 'center' }
        );
      }

      // PDF'i indir
      const fileName = `${appInfo.name.replace(/[^a-z0-9]/gi, '_')}_Analiz_${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error('PDF oluşturma hatası:', error);
      alert('PDF oluşturulurken bir hata oluştu.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Button
      onClick={generatePDF}
      disabled={isGenerating}
      className="w-full md:w-auto"
    >
      {isGenerating ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          PDF Oluşturuluyor...
        </>
      ) : (
        <>
          <Download className="mr-2 h-4 w-4" />
          PDF İndir
        </>
      )}
    </Button>
  );
}


