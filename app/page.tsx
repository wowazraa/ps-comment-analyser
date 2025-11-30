'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LinkInput } from '@/components/LinkInput';
import { Platform } from '@/lib/types';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (url: string, platform: Platform) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/scrape-and-analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!data.success) {
        toast.error(data.error || 'Bir hata oluştu');
        setIsLoading(false);
        return;
      }

      // Analiz sonuçlarını sessionStorage'a kaydet
      const analysisId = Date.now().toString();
      sessionStorage.setItem(`analysis-${analysisId}`, JSON.stringify(data.data));

      // Analiz sayfasına yönlendir
      router.push(`/analysis/${analysisId}`);
    } catch (error) {
      console.error('Analiz hatası:', error);
      toast.error('Analiz yapılırken bir hata oluştu');
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            App Review Analyzer
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8">
            Play Store ve App Store yorumlarını analiz edin
          </p>
        </motion.div>

        {/* Link Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-16"
        >
          <LinkInput onAnalyze={handleAnalyze} isLoading={isLoading} />
        </motion.div>

        {/* How It Works */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Nasıl Çalışır?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2">1</div>
              <h3 className="text-xl font-semibold text-white mb-2">Link Yapıştır</h3>
              <p className="text-white/80">
                Play Store veya App Store uygulama linkini yapıştırın
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2">2</div>
              <h3 className="text-xl font-semibold text-white mb-2">Analiz Et</h3>
              <p className="text-white/80">
                Yorumlar otomatik olarak çekilir ve analiz edilir
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-white mb-2">3</div>
              <h3 className="text-xl font-semibold text-white mb-2">Rapor İndir</h3>
              <p className="text-white/80">
                Detaylı raporu görüntüleyin ve PDF olarak indirin
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="max-w-4xl mx-auto mt-16"
        >
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Özellikler
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">📊 Detaylı İstatistikler</h3>
              <p className="text-white/80">Puan dağılımı, ortalama puan ve trend analizi</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">😊 Duygu Analizi</h3>
              <p className="text-white/80">Pozitif, nötr ve negatif yorum analizi</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">🎯 Konu Analizi</h3>
              <p className="text-white/80">Performans, UI/UX, bug ve özellik istekleri</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4">
              <h3 className="text-lg font-semibold text-white mb-2">📄 PDF Rapor</h3>
              <p className="text-white/80">Profesyonel PDF rapor indirme</p>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}
