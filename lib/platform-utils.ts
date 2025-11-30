import { Platform } from './types';

/**
 * URL'den platform tespiti yapar (client-side safe)
 */
export function detectPlatform(url: string): Platform | null {
  if (url.includes('play.google.com') || url.includes('play-store')) {
    return 'play-store';
  }
  if (url.includes('apps.apple.com') || url.includes('app-store')) {
    return 'app-store';
  }
  return null;
}

