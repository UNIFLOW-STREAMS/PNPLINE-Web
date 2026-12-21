import Landing from "./air-landing";
import type { Metadata, Viewport } from 'next';
import JsonLd from './json-ld';
import {homeStructuredData} from './structured-data';
import {getSiteUrl, siteData} from './site-data';

export const viewport: Viewport = {viewportFit: 'cover'};

export function generateMetadata(): Metadata {
  const base = getSiteUrl();
  return {title: siteData.homeTitle, description: siteData.homeDescription,
    ...(base && {
      alternates: {canonical: base},
      openGraph: {
        type: 'website', siteName: siteData.name, locale: 'zh_CN', url: base,
        title: siteData.homeTitle, description: siteData.homeDescription,
      },
    })};
}

export default function Home() {
  return <>
    <JsonLd data={homeStructuredData()}/>
    <Landing alternateUrl={getSiteUrl(process.env.EN_SITE_URL ?? '')}/>
  </>;
}
