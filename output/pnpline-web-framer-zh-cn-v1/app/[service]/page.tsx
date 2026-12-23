import {ArrowDown, ArrowUpRight, Box, ChevronRight, ClipboardList, MapPin, Menu, Tag, Truck, Warehouse, X} from 'lucide-react';
import '../guides.css';
import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import JsonLd from '../json-ld';
import {guides, type ServiceGuide} from '../service-guides';
import {getSiteUrl, siteData} from '../site-data';
import {sharedNodes} from '../structured-data';

const icons = {
  warehouse: Warehouse,
  map: MapPin,
  box: Box,
  tag: Tag,
  truck: Truck,
  clipboard: ClipboardList,
};

type PageProps = {params: Promise<{service: string}>};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(guide => ({service: guide.slug}));
}

async function getGuide(params: PageProps['params']): Promise<ServiceGuide> {
  const {service} = await params;
  const guide = guides.find(item => item.slug === service);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
  const guide = await getGuide(params);
  const base = getSiteUrl();
  const title = guide.pageTitle + '｜PNPLINE';
  const {description} = guide;
  if (!base) return {title, description};

  const url = new URL('/' + guide.slug + '/', base).href;
  return {
    title,
    description,
    alternates: {canonical: url},
    openGraph: {
      type: 'website',
      siteName: siteData.name,
      locale: 'zh_CN',
      url,
      title,
      description,
      images: [{url: new URL(guide.image.src, base).href, alt: guide.image.alt}],
    },
  };
}

function serviceStructuredData(guide: ServiceGuide) {
  const base = getSiteUrl();
  if (!base) return null;
  const url = new URL('/' + guide.slug + '/', base).href;
  const organization = base + '#organization';
  const website = base + '#website';
  const service = url + '#service';
  const breadcrumb = url + '#breadcrumb';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...sharedNodes(base),
      {
        '@type': 'WebPage',
        '@id': url + '#webpage',
        url,
        name: guide.pageTitle,
        description: guide.description,
        inLanguage: siteData.language,
        isPartOf: {'@id': website},
        mainEntity: {'@id': service},
        breadcrumb: {'@id': breadcrumb},
      },
      {
        '@type': 'Service',
        '@id': service,
        url,
        name: guide.title,
        description: guide.description,
        provider: {'@id': organization},
        areaServed: (guide.slug === 'china-us-freight' ? ['中国', '美国'] : ['美国'])
          .map(name => ({'@type': 'Country', name})),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': breadcrumb,
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: base},
          {'@type': 'ListItem', position: 2, name: guide.label, item: url},
        ],
      },
    ],
  };
}

function ServiceNavigation({current}: {current: string}) {
  return <nav aria-label="物流服务">
    {guides.map(guide => (
      <a key={guide.slug} href={'/' + guide.slug + '/'} aria-current={guide.slug === current ? 'page' : undefined}>
        {guide.label}
      </a>
    ))}
  </nav>;
}

function BrandLink() {
  return <a href="/" aria-label="PNPLINE 首页">
    <img src="/assets/logo.webp" alt="PNPLINE" width={1500} height={400}/>
  </a>;
}

export default async function ServiceGuidePage({params}: PageProps) {
  const guide = await getGuide(params);
  const structuredData = serviceStructuredData(guide);

  return (
    <div className="sg" data-guide={guide.slug}>
      {structuredData && <JsonLd data={structuredData}/>}
      <header className="sg-header">
        <BrandLink/>
        <ServiceNavigation current={guide.slug}/>
        <a href="/#quote" className="sg-cta">获取报价 <ArrowUpRight size={17} aria-hidden="true"/></a>
        <details className="sg-menu">
          <summary aria-label="服务菜单"><Menu size={22} aria-hidden="true"/><X size={22} aria-hidden="true"/></summary>
          <ServiceNavigation current={guide.slug}/>
        </details>
      </header>
      <main>
        <section className="sg-hero">
          <div className="sg-copy">
            <nav className="sg-crumb" aria-label="当前位置">
              <a href="/">首页</a><ChevronRight size={15} aria-hidden="true"/><span aria-current="page">{guide.label}</span>
            </nav>
            <h1>{guide.title}</h1>
            <p>{guide.introduction}</p>
            <div className="sg-actions">
              <a href="#details" className="sg-cta">查看服务详情 <ArrowDown size={17} aria-hidden="true"/></a>
              <a href="/#quote" className="sg-text">咨询报价 <ArrowUpRight size={17} aria-hidden="true"/></a>
            </div>
          </div>
          <div className="sg-art">
            <svg className="sg-route" viewBox="0 0 760 490" fill="none" aria-hidden="true">
              <path d="M45 322C-4 208 136 109 336 82S741 117 708 251C680 358 492 423 319 417" stroke="currentColor" strokeWidth="1.8" strokeDasharray="6 7"/>
              {[ [45,322], [319,417], [674,152] ].map(([cx,cy]) =>
                <circle key={cx} cx={cx} cy={cy} r="7" stroke="white" strokeWidth="4" fill="currentColor"/>)}
            </svg>
            <img src={guide.image.src} alt={guide.image.alt} width={1200} height={800} fetchPriority="high"/>
          </div>
        </section>
        <section className="sg-section" id="details">
          <p className="sg-kicker">{guide.detailKicker}</p>
          <h2>{guide.detailHeading}</h2>
          <div className="sg-options">
            {guide.options.map(option => {
              const Icon = icons[option.icon];
              return <article key={option.title}>
                <Icon size={26} strokeWidth={1.7} aria-hidden="true"/>
                <h3>{option.title}</h3>
                <p>{option.text}</p>
              </article>;
            })}
          </div>
        </section>
        <section className="sg-section sg-process">
          <h2>操作流程</h2>
          <ol>
            {guide.steps.map(step => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="sg-section sg-faq">
          <h2>常见问题</h2>
          {guide.faq.map(item => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </section>
        <div className="sg-end">
          <h2>{guide.quoteHeading}</h2>
          <a href="/#quote" className="sg-cta">获取报价 <ArrowUpRight size={17} aria-hidden="true"/></a>
        </div>
      </main>
      <footer className="sg-footer">
        <BrandLink/>
        <p>© {new Date().getFullYear()} PNPLINE</p>
        <a href="/">首页</a>
        <a href="/privacy/">隐私声明</a>
        <a href="https://beian.miit.gov.cn/">粤ICP备19055173号-2</a>
      </footer>
    </div>
  );
}
