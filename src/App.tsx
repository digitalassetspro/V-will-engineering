import React, { useCallback, useEffect, useState } from 'react';
import { BUSINESS, SERVICES, type Lang } from './data/siteData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { MobileContactBar } from './components/MobileContactBar';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage, LegalPage, LocationsPage, ProjectsPage } from './pages/SecondaryPages';
import { captureUtmParams, trackEvent } from './lib/analytics';
import { applyPageSeo } from './lib/seo';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.split('?')[0].split('#')[0];
  return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [preselectedCity, setPreselectedCity] = useState<string>('');
  const [preselectedServiceContext, setPreselectedServiceContext] = useState<string>('');

  useEffect(() => {
    captureUtmParams();
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const slug = currentPath.replace(/^\/|\/$/g, '');
    const matchedService = SERVICES.find((s) => s.slug === slug);

    if (matchedService) {
      applyPageSeo({
        title: `${matchedService.name} in South India | ${BUSINESS.shortName}`,
        description: `${matchedService.shortBenefit} Delivered by ${BUSINESS.legalName} across South India. Submit an enquiry today.`,
        canonicalPath: `/${matchedService.slug}/`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Service',
              name: matchedService.name,
              description: matchedService.summary,
              provider: {
                '@type': 'Organization',
                name: BUSINESS.legalName,
                url: BUSINESS.url,
              },
              areaServed: {
                '@type': 'Place',
                name: 'South India',
              },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: BUSINESS.url,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: matchedService.name,
                  item: `${BUSINESS.url}/${matchedService.slug}/`,
                },
              ],
            },
          ],
        },
      });
      trackEvent('view_service', { service_slug: matchedService.slug });
    } else if (currentPath === '/about-us/') {
      applyPageSeo({
        title: `About Us | ${BUSINESS.legalName}`,
        description: `Learn about ${BUSINESS.legalName}, our leadership (M. Srikanth & A. Murugesan), 43+ years of combined engineering experience and 179+ completed projects across South India.`,
        canonicalPath: '/about-us/',
      });
    } else if (currentPath === '/projects/') {
      applyPageSeo({
        title: `Projects & Engineering Scope Portfolio | ${BUSINESS.shortName}`,
        description: `Explore representative commercial construction, renovation, epoxy flooring, waterproofing and infrastructure project scopes by ${BUSINESS.shortName} across South India.`,
        canonicalPath: '/projects/',
      });
    } else if (currentPath === '/locations/') {
      applyPageSeo({
        title: `South India Service Coverage | ${BUSINESS.shortName}`,
        description: `Commercial construction and specialist engineering services across Chennai, Bengaluru, Hyderabad, Coimbatore, Kochi, Madurai and South India cities subject to scope.`,
        canonicalPath: '/locations/',
      });
    } else if (currentPath === '/privacy-policy/') {
      applyPageSeo({
        title: `Privacy Policy | ${BUSINESS.shortName}`,
        description: `How ${BUSINESS.legalName} handles project enquiry information and contact consent.`,
        canonicalPath: '/privacy-policy/',
      });
    } else if (currentPath === '/terms/') {
      applyPageSeo({
        title: `Terms of Use | ${BUSINESS.shortName}`,
        description: `Terms governing website use and project estimate requests for ${BUSINESS.legalName}.`,
        canonicalPath: '/terms/',
      });
    } else {
      applyPageSeo({
        title: "V-Will Engineering | South India's Commercial Construction & Engineering Works",
        description:
          "South India's commercial construction & engineering works: building construction, renovation, waterproofing, epoxy coating & 11 specialist services. Submit an enquiry today.",
        canonicalPath: '/',
      });
    }

    trackEvent('page_view', { route: currentPath });
  }, [currentPath]);

  const navigate = useCallback((targetPath: string, sectionId?: string) => {
    const normalized = normalizePath(targetPath);
    if (normalized !== normalizePath(window.location.pathname)) {
      window.history.pushState({}, '', normalized);
      setCurrentPath(normalized);
    }

    if (sectionId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const targetEl = document.getElementById(sectionId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenEstimate = useCallback(() => {
    const slug = currentPath.replace(/^\/|\/$/g, '');
    const isServicePage = SERVICES.some((s) => s.slug === slug);
    if (isServicePage) {
      const el = document.getElementById('service-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (currentPath === '/locations/') {
      const el = document.getElementById('location-enquiry');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/', 'enquiry-form');
  }, [currentPath, navigate]);

  const handlePreselectAndScroll = useCallback(
    (opts: { serviceContext?: string; city?: string }) => {
      if (opts.serviceContext !== undefined) setPreselectedServiceContext(opts.serviceContext);
      if (opts.city !== undefined) setPreselectedCity(opts.city);
      navigate('/', 'enquiry-form');
    },
    [navigate]
  );

  const renderPage = () => {
    const slug = currentPath.replace(/^\/|\/$/g, '');
    const matchedService = SERVICES.find((s) => s.slug === slug);
    if (matchedService) {
      return (
        <ServiceDetailPage
          service={matchedService}
          lang={lang}
          onNavigate={navigate}
        />
      );
    }

    switch (currentPath) {
      case '/about-us/':
        return <AboutPage lang={lang} onNavigate={navigate} />;
      case '/projects/':
        return (
          <ProjectsPage
            lang={lang}
            onNavigate={navigate}
            onPreselectAndScroll={handlePreselectAndScroll}
          />
        );
      case '/locations/':
        return <LocationsPage lang={lang} onNavigate={navigate} />;
      case '/privacy-policy/':
        return <LegalPage type="privacy" onNavigate={navigate} />;
      case '/terms/':
        return <LegalPage type="terms" onNavigate={navigate} />;
      default:
        return (
          <HomePage
            lang={lang}
            onChangeLang={setLang}
            onNavigate={navigate}
            preselectedCity={preselectedCity}
            preselectedServiceContext={preselectedServiceContext}
            onPreselectAndScroll={handlePreselectAndScroll}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5EF] text-[#202724] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B493B] focus:text-[#F7F5EF] focus:rounded-sm"
      >
        Skip to main content
      </a>

      <Header
        currentPath={currentPath}
        lang={lang}
        onNavigate={navigate}
        onOpenEstimate={handleOpenEstimate}
      />

      <div id="main-content" className="flex-1">
        {renderPage()}
      </div>

      <Footer lang={lang} onNavigate={navigate} />
      <MobileContactBar lang={lang} />
    </div>
  );
}
