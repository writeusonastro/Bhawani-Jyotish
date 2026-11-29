import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FloatingActions } from './components/FloatingActions';
import { Language } from './types/astrology';
import { Loader2 } from 'lucide-react';
import { LazySection } from './components/LazySection';

// Code-split below-the-fold sections & heavy interactive tools for instant mobile first paint
const ServicesSection = lazy(() => import('./components/ServicesSection').then(m => ({ default: m.ServicesSection })));
const ContactSection = lazy(() => import('./components/ContactSection').then(m => ({ default: m.ContactSection })));
const PanditJiBioCard = lazy(() => import('./components/PanditJiBioCard').then(m => ({ default: m.PanditJiBioCard })));
const Footer = lazy(() => import('./components/Footer').then(m => ({ default: m.Footer })));
const KundliGenerator = lazy(() => import('./components/KundliGenerator').then(m => ({ default: m.KundliGenerator })));
const GunMilan = lazy(() => import('./components/GunMilan').then(m => ({ default: m.GunMilan })));
const PanchangMuhurat = lazy(() => import('./components/PanchangMuhurat').then(m => ({ default: m.PanchangMuhurat })));
const AskAstrologer = lazy(() => import('./components/AskAstrologer').then(m => ({ default: m.AskAstrologer })));
const GemstoneRudrakshaFinder = lazy(() => import('./components/GemstoneRudrakshaFinder').then(m => ({ default: m.GemstoneRudrakshaFinder })));
const DigitalJapaMala = lazy(() => import('./components/DigitalJapaMala').then(m => ({ default: m.DigitalJapaMala })));
const DoshNivaranGuide = lazy(() => import('./components/DoshNivaranGuide').then(m => ({ default: m.DoshNivaranGuide })));
const DailyRashifal = lazy(() => import('./components/DailyRashifal').then(m => ({ default: m.DailyRashifal })));
const CityLocalSeoSection = lazy(() => import('./components/CityLocalSeoSection').then(m => ({ default: m.CityLocalSeoSection })));
const InternationalConsultation = lazy(() => import('./components/InternationalConsultation').then(m => ({ default: m.InternationalConsultation })));
const SeoKeywordHub = lazy(() => import('./components/SeoKeywordHub').then(m => ({ default: m.SeoKeywordHub })));
const Testimonials = lazy(() => import('./components/Testimonials').then(m => ({ default: m.Testimonials })));
const LogoDownloadModal = lazy(() => import('./components/LogoDownloadModal').then(m => ({ default: m.LogoDownloadModal })));

// Lightweight non-blocking loader component
const TabLoadingFallback = ({ lang }: { lang: Language }) => (
  <div className="py-16 sm:py-24 text-center px-4 max-w-md mx-auto flex flex-col items-center justify-center">
    <div className="w-12 h-12 rounded-full bg-[#0c1334] border border-amber-500/30 flex items-center justify-center text-[#f99c00] mb-3 shadow-[0_0_20px_rgba(249,156,0,0.25)] animate-pulse">
      <Loader2 className="w-6 h-6 animate-spin text-[#fcbb00]" />
    </div>
    <p className="font-yatra text-base sm:text-lg text-[#ffd236] drop-shadow-xs">॥ ॐ श्री गणेशाय नमः ॥</p>
    <p className="text-xs text-slate-400 mt-1 font-medium">
      {lang === 'en' ? 'Loading authentic Vedic calculations...' : lang === 'hi' ? 'शास्त्रोक्त वैदिक गणनाएं लोड हो रही हैं...' : 'શાસ્ત્રોક્ત વૈદિક ગણતરી લોડ થઈ રહી છે...'}
    </p>
  </div>
);

export function App() {
  const [activeTab, setActiveTab] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const requestedTab = params.get('tab') || params.get('target');
      if (requestedTab) return requestedTab;
      
      const source = params.get('source');
      const country = params.get('country');
      const nri = params.get('nri');
      const campaign = params.get('utm_campaign') || '';
      
      if (
        source === 'abroad' || 
        Boolean(country) || 
        Boolean(nri) || 
        campaign.includes('abroad') || 
        campaign.includes('nri') || 
        campaign.includes('usa') ||
        campaign.includes('uk') ||
        campaign.includes('canada')
      ) {
        return 'international';
      }
    }
    return 'home';
  });

  const lang: Language = 'hi';
  const [askAiQuery, setAskAiQuery] = useState<string | undefined>(undefined);
  const [isLogoStudioOpen, setIsLogoStudioOpen] = useState<boolean>(false);

  // Dynamic SEO Title & Meta Description synchronizer for active tab & landing URLs
  useEffect(() => {
    if (typeof document === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const country = params.get('country')?.toLowerCase();

    let title = 'भवानी ज्योतिष | माँ माजीसा कृपा | लव प्रॉब्लम सॉल्यूशन व वैदिक ज्योतिष केंद्र';
    let desc = 'भवानी ज्योतिष केंद्र (पं. विरेंद्र कुमार जोशी) - 35+ वर्ष प्रतिष्ठित वैदिक ज्योतिष संस्थान। प्रामाणिक जन्म कुंडली, 36 गुण विवाह मिलान, वास्तु शास्त्र एवं विदेश परामर्श।';

    if (country === 'usa' || (activeTab === 'international' && country === 'usa')) {
      title = 'USA में सर्वश्रेष्ठ भारतीय ज्योतिषाचार्य | भवानी ज्योतिष केंद्र (पंडित विरेंद्र कुमार जोशी)';
      desc = 'USA (कैलिफोर्निया, न्यू जर्सी, टेक्सास, न्यूयॉर्क) में भारतीय परिवारों हेतु प्रामाणिक वैदिक ज्योतिष, कुंडली मिलान एवं विवाह-करियर मार्गदर्शन।';
    } else if (country === 'uk' || (activeTab === 'international' && country === 'uk')) {
      title = 'UK व लंदन में सर्वश्रेष्ठ भारतीय ज्योतिषाचार्य | भवानी ज्योतिष केंद्र';
      desc = 'लंदन, लीसेस्टर, वेम्बली एवं बर्मिंघम के प्रवासी भारतीय परिवारों हेतु कुंडली मिलान, मांगलिक दोष निवारण व व्यापार मुहूर्त।';
    } else if (country === 'canada' || (activeTab === 'international' && country === 'canada')) {
      title = 'कनाडा (Toronto, Brampton) में सर्वश्रेष्ठ भारतीय ज्योतिषाचार्य | भवानी ज्योतिष';
      desc = 'टोरंटो, ब्रैम्पटन व वैंकूवर के प्रवासी परिवारों हेतु वैदिक कुंडली फलादेश, विवाह मिलान एवं विदेश करियर मार्गदर्शन।';
    } else if (country === 'australia' || (activeTab === 'international' && country === 'australia')) {
      title = 'ऑस्ट्रेलिया में शीर्ष भारतीय ज्योतिषाचार्य (Sydney, Melbourne) | भवानी ज्योतिष';
      desc = 'सिडनी व मेलबर्न में ऑनलाइन वैदिक ज्योतिष, 36 गुण मिलान एवं PR सेटलमेंट मार्गदर्शन।';
    } else if (country === 'uae' || (activeTab === 'international' && country === 'uae')) {
      title = 'दुबई व UAE में सर्वश्रेष्ठ भारतीय ज्योतिषाचार्य | भवानी ज्योतिष केंद्र';
      desc = 'दुबई, अबू धाबी व खाड़ी देशों में व्यापारिक मुहूर्त, नौकरी व पारिवारिक ज्योतिष परामर्श।';
    } else if (activeTab === 'international') {
      title = 'अंतरराष्ट्रीय प्रवासी भारतीय (NRI) वैदिक ज्योतिष पोर्टल | भवानी ज्योतिष केंद्र';
      desc = 'विश्वभर (USA, UK, Canada, Australia, UAE) में ऑनलाइन वैदिक ज्योतिष परामर्श, जन्म कुंडली एवं 36 गुण मिलान।';
    } else if (activeTab === 'gun-milan') {
      title = 'विवाह हेतु 36 गुण मिलान एवं कुंडली मिलान | भवानी ज्योतिष केंद्र';
      desc = 'विवाह हेतु प्रामाणिक अष्टकूट 36 गुण मिलान, नाड़ी दोष, भकूट दोष, गण दोष परिहार एवं दांपत्य सुख का संपूर्ण वैदिक विश्लेषण।';
    } else if (activeTab === 'kundli') {
      title = 'सटीक वैदिक जन्म कुंडली चक्र, महादशा एवं ग्रह स्थिति | भवानी ज्योतिष केंद्र';
      desc = 'सटीक लग्न व नवमांश कुंडली चक्र, विंशोत्तरी महादशा, अष्टकवर्ग, राजयोग व ग्रह फलादेश। 100% शास्त्रोक्त गणना।';
    } else if (activeTab === 'panchang') {
      title = 'आज का पंचांग, चौघड़िया एवं शुभ मुहूर्त | भवानी ज्योतिष केंद्र';
      desc = 'तिथि, वार, नक्षत्र, योग, करण, राहुकाल, अभिजीत मुहूर्त एवं अमृत-शुभ चौघड़िया की सटीक दैनिक गणना।';
    } else if (activeTab === 'dosh-guide') {
      title = 'कालसर्प, मांगलिक, पितृ दोष व साढ़ेसाती संपूर्ण निवारण मार्गदर्शिका | भवानी ज्योतिष';
      desc = 'कुंडली के मुख्य दोषों के लक्षण, प्रभाव एवं प्रामाणिक वैदिक सात्विक उपाय व अनुष्ठान विधि।';
    } else if (activeTab === 'gemstones') {
      title = 'राशि अनुसार भाग्यशाली रत्न एवं रुद्राक्ष चयन परामर्श | भवानी ज्योतिष केंद्र';
      desc = 'अपनी जन्म राशि व लग्न के अनुसार धारण करें शुद्ध अभिमंत्रित रत्न व रुद्राक्ष। जीवन में समृद्धि, आरोग्य व सफलता के लिए।';
    } else if (activeTab === 'rashifal') {
      title = 'दैनिक राशिफल (12 राशियां) एवं आज का भविष्यफल | भवानी ज्योतिष केंद्र';
      desc = 'मेष से मीन राशि का दैनिक राशिफल, लकी नंबर, शुभ रंग एवं ज्योतिषीय उपाय।';
    } else if (activeTab === 'contact') {
      title = 'संपर्क एवं परामर्श - पंडित श्री विरेंद्र कुमार जोशी | भवानी ज्योतिष केंद्र मेहसाणा';
      desc = 'सीधे संपर्क करें: फोन +91 99090 87902। नागलपुर, मेहसाणा (गुजरात) मुख्य कार्यालय एवं विश्वभर में ऑनलाइन परामर्श।';
    }

    document.title = title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);

    // Dynamic Canonical & og:url management: provides self-referencing canonical for country landing pages & tool tabs
    let targetUrl = 'https://bhawanijyotish.online/';
    if (country) {
      targetUrl = `https://bhawanijyotish.online/?country=${country}`;
    } else if (activeTab !== 'home') {
      targetUrl = `https://bhawanijyotish.online/?tab=${activeTab}`;
    }

    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', targetUrl);
    }
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) {
      ogUrl.setAttribute('content', targetUrl);
    }
  }, [activeTab, lang]);

  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
    document.documentElement.style.colorScheme = 'dark';
    document.documentElement.style.backgroundColor = '#050714';
    if (document.body) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
      document.body.style.colorScheme = 'dark';
      document.body.style.backgroundColor = '#050714';
    }
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab]);

  // On-demand tab prefetching triggered only on hover/touch - avoids flooding network on mobile
  const handlePrefetchTab = (tabId: string) => {
    if (tabId === 'kundli') import('./components/KundliGenerator');
    else if (tabId === 'gun-milan') import('./components/GunMilan');
    else if (tabId === 'panchang') import('./components/PanchangMuhurat');
    else if (tabId === 'ask-astrologer') import('./components/AskAstrologer');
    else if (tabId === 'gemstones') import('./components/GemstoneRudrakshaFinder');
    else if (tabId === 'rashifal') import('./components/DailyRashifal');
    else if (tabId === 'dosh-guide') import('./components/DoshNivaranGuide');
  };

  const handleAskAI = (contextQuery: string) => {
    setAskAiQuery(contextQuery);
    setActiveTab('ask-astrologer');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="min-h-screen flex flex-col font-jakarta selection:bg-[#f99c00] selection:text-black bg-[#050714] text-slate-100 overflow-x-clip w-full max-w-full">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        lang={lang}
        onPrefetchTab={handlePrefetchTab}
        onOpenLogoStudio={() => setIsLogoStudioOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-full overflow-x-clip pb-24 md:pb-0">
        <Suspense fallback={<TabLoadingFallback lang={lang} />}>
          {activeTab === 'home' && (
            <div>
              {/* Hero Section - Instant render */}
              <Hero
                lang={lang}
                setActiveTab={setActiveTab}
                onOpenLogoStudio={() => setIsLogoStudioOpen(true)}
              />

              {/* Core Services Section - Deferred chunk for instant above-the-fold Hero load */}
              <div id="services-section-anchor" className="scroll-mt-20">
                <LazySection minHeight="320px" rootMargin="450px">
                  <Suspense fallback={<TabLoadingFallback lang={lang} />}>
                    <ServicesSection
                      lang={lang}
                      onSelectService={(id) => {
                        if (id === 'kundli') setActiveTab('kundli');
                        else if (id === 'matchmaking') setActiveTab('gun-milan');
                        else if (id === 'dosh') setActiveTab('dosh-guide');
                      }}
                    />
                  </Suspense>
                </LazySection>
              </div>

              {/* Astrologer Biography & Authenticity - Deferred */}
              <LazySection minHeight="240px" rootMargin="350px">
                <Suspense fallback={null}>
                  <PanditJiBioCard lang={lang} />
                </Suspense>
              </LazySection>

              {/* Contact & Address Section - Deferred */}
              <LazySection minHeight="260px" rootMargin="350px">
                <Suspense fallback={null}>
                  <ContactSection lang={lang} />
                </Suspense>
              </LazySection>

              {/* Panchang & Muhurat Highlight - Deferred */}
              <LazySection minHeight="200px">
                <Suspense fallback={null}>
                  <PanchangMuhurat lang={lang} />
                </Suspense>
              </LazySection>

              {/* Dedicated International & NRI Consultation Section - Deferred */}
              <LazySection minHeight="250px">
                <Suspense fallback={null}>
                  <InternationalConsultation lang={lang} />
                </Suspense>
              </LazySection>

              {/* City-Wise Local SEO Centers Section - Deferred */}
              <LazySection minHeight="300px">
                <Suspense fallback={null}>
                  <CityLocalSeoSection lang={lang} setActiveTab={setActiveTab} />
                </Suspense>
              </LazySection>

              {/* Testimonials - Deferred */}
              <LazySection minHeight="200px">
                <Suspense fallback={null}>
                  <Testimonials lang={lang} />
                </Suspense>
              </LazySection>

              {/* High-Ranking Search & Topic Explorer Hub - Deferred */}
              <LazySection minHeight="250px">
                <Suspense fallback={null}>
                  <SeoKeywordHub lang={lang} setActiveTab={setActiveTab} />
                </Suspense>
              </LazySection>
            </div>
          )}

          {activeTab === 'city-centers' && (
            <div className="py-4">
              <CityLocalSeoSection lang={lang} setActiveTab={setActiveTab} />
              <SeoKeywordHub lang={lang} setActiveTab={setActiveTab} />
            </div>
          )}

          {activeTab === 'international' && (
            <div className="py-4">
              <InternationalConsultation lang={lang} />
            </div>
          )}

          {activeTab === 'kundli' && (
            <KundliGenerator 
              lang={lang} 
              onAskAI={handleAskAI} 
            />
          )}

          {activeTab === 'gun-milan' && (
            <GunMilan lang={lang} />
          )}

          {activeTab === 'gemstones' && (
            <GemstoneRudrakshaFinder lang={lang} />
          )}

          {activeTab === 'japa-mala' && (
            <DigitalJapaMala lang={lang} />
          )}

          {activeTab === 'rashifal' && (
            <DailyRashifal
              lang={lang}
              onSelectRashi={() => {}}
            />
          )}

          {activeTab === 'dosh-guide' && (
            <DoshNivaranGuide lang={lang} />
          )}

          {activeTab === 'panchang' && (
            <PanchangMuhurat lang={lang} />
          )}

          {activeTab === 'services' && (
            <div className="py-4">
              <div className="max-w-7xl mx-auto px-4 mb-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setActiveTab('home')}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#ffd236] hover:text-white bg-[#0c1334] border border-amber-500/40 px-3.5 py-1.5 rounded-xl transition-all cursor-pointer shadow-md"
                >
                  <span>←</span>
                  <span>मुख्य पृष्ठ पर लौटें</span>
                </button>
              </div>
              <ServicesSection
                lang={lang}
                onSelectService={(id) => {
                  if (id === 'kundli') setActiveTab('kundli');
                  else if (id === 'matchmaking') setActiveTab('gun-milan');
                  else if (id === 'dosh') setActiveTab('dosh-guide');
                }}
              />
              <SeoKeywordHub lang={lang} setActiveTab={setActiveTab} />
            </div>
          )}

          {activeTab === 'ask-astrologer' && (
            <AskAstrologer
              lang={lang}
              initialQuery={askAiQuery}
            />
          )}

          {activeTab === 'contact' && (
            <ContactSection
              lang={lang}
            />
          )}
        </Suspense>
      </main>

      {/* Floating Call & WhatsApp Buttons */}
      <FloatingActions
        lang={lang}
        onOpenAskAI={() => {
          setActiveTab('ask-astrologer');
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
      />

      {/* 300 DPI Transparent PNG Logo Studio Modal */}
      {isLogoStudioOpen && (
        <Suspense fallback={null}>
          <LogoDownloadModal
            isOpen={isLogoStudioOpen}
            onClose={() => setIsLogoStudioOpen(false)}
            lang={lang}
          />
        </Suspense>
      )}

      {/* Footer - Deferred below the fold */}
      <LazySection minHeight="180px" rootMargin="350px">
        <Suspense fallback={null}>
          <Footer
            setActiveTab={setActiveTab}
            lang={lang}
            onOpenLogoStudio={() => setIsLogoStudioOpen(true)}
          />
        </Suspense>
      </LazySection>
    </div>
  );
}
export default App;
