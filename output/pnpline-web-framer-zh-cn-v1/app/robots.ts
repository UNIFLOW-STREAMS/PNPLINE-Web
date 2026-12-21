import type { MetadataRoute } from 'next';
import { allowIndexing, getSiteUrl } from './site-data';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  const base = getSiteUrl();
  return {
    rules: { userAgent: '*', allow: '/' },
    ...(base && allowIndexing && {
      sitemap: new URL('/sitemap.xml', base).href,
    }),
  };
}
