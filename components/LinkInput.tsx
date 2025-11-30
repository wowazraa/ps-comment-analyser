'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { detectPlatform } from '@/lib/platform-utils';
import { Platform } from '@/lib/types';
import { Loader2, Play, Smartphone } from 'lucide-react';

interface LinkInputProps {
  onAnalyze: (url: string, platform: Platform) => void;
  isLoading?: boolean;
}

export function LinkInput({ onAnalyze, isLoading = false }: LinkInputProps) {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [detectedPlatform, setDetectedPlatform] = useState<Platform | null>(null);

  const handleUrlChange = (value: string) => {
    setUrl(value);
    setError('');
    
    if (value.trim()) {
      const platform = detectPlatform(value);
      setDetectedPlatform(platform);
      
      if (!platform) {
        setError('Geçersiz URL. Lütfen Play Store veya App Store linki girin.');
      }
    } else {
      setDetectedPlatform(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Lütfen bir URL girin.');
      return;
    }

    const platform = detectPlatform(url);
    if (!platform) {
      setError('Geçersiz URL. Lütfen Play Store veya App Store linki girin.');
      return;
    }

    onAnalyze(url, platform);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl">Uygulama Linkini Girin</CardTitle>
        <CardDescription>
          Play Store veya App Store uygulama linkini yapıştırın
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <div className="flex gap-2">
              <Input
                type="url"
                placeholder="https://play.google.com/store/apps/details?id=..."
                value={url}
                onChange={(e) => handleUrlChange(e.target.value)}
                disabled={isLoading}
                className="flex-1"
              />
              {detectedPlatform && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  {detectedPlatform === 'play-store' ? (
                    <Play className="h-3 w-3" />
                  ) : (
                    <Smartphone className="h-3 w-3" />
                  )}
                  {detectedPlatform === 'play-store' ? 'Play Store' : 'App Store'}
                </Badge>
              )}
            </div>
            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}
          </div>
          <Button 
            type="submit" 
            disabled={isLoading || !detectedPlatform}
            className="w-full"
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analiz Ediliyor...
              </>
            ) : (
              'Analiz Et'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}


