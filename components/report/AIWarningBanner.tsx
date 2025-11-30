'use client';

import { AlertCircle, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function AIWarningBanner() {
  return (
    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mt-6">
      <div className="flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-sm text-yellow-800">
            ⚠ AI-generated insights from comments. Not official metrics.
          </p>
          <Button
            variant="link"
            className="h-auto p-0 text-xs text-yellow-700 hover:text-yellow-900 mt-1"
            asChild
          >
            <a href="#" className="flex items-center gap-1">
              Help us improve
              <ExternalLink className="h-3 w-3" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

