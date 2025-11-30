'use client';

import { AppInfo } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Smartphone, RefreshCw } from 'lucide-react';
import Image from 'next/image';

interface ReportHeaderProps {
  appInfo: AppInfo;
  analyzedAt: Date;
  onReAnalyze?: () => void;
}

export function ReportHeader({ appInfo, analyzedAt, onReAnalyze }: ReportHeaderProps) {
  const platformBadge = appInfo.platform === 'play-store' ? (
    <Badge variant="secondary" className="flex items-center gap-1">
      <Play className="h-3 w-3" />
      Play Store
    </Badge>
  ) : (
    <Badge variant="secondary" className="flex items-center gap-1">
      <Smartphone className="h-3 w-3" />
      App Store
    </Badge>
  );

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(date);
  };

  return (
    <div className="border-b bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 shadow-lg">
      <div className="container mx-auto px-4 py-8">
        {/* Top Row: Logo and Platform Badge */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-xl flex items-center justify-center shadow-lg border border-white/30">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Fineria AI</h1>
              <p className="text-xs text-white/80">Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {platformBadge}
            {onReAnalyze && (
              <Button
                variant="outline"
                onClick={onReAnalyze}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-lg border-white/30 text-white hover:bg-white/20"
              >
                <RefreshCw className="h-4 w-4" />
                Re-analyze
              </Button>
            )}
          </div>
        </div>

        {/* App Info Section */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 shadow-xl border border-white/20">
          <div className="flex items-start gap-6">
            {appInfo.icon && (
              <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-white/30 shadow-lg">
                <Image
                  src={appInfo.icon}
                  alt={appInfo.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">{appInfo.name}</h2>
              <p className="text-lg text-white/90 mb-3">{appInfo.developer}</p>
              <div className="flex items-center gap-2 text-sm text-white/80">
                <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                  📅 Analiz Tarihi: {formatDate(analyzedAt)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

