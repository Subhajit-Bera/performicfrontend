import { Inter, Sora, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Measurement from './search/Measurement';
import { headers } from 'next/headers';
import Analytics from './search/Analytics';
import { site, translated } from './search/site';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import LanguageSelectorModal from './components/LanguageSelectorModal';
import { Toaster } from 'sonner';

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-sora", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["italic"], variable: "--font-instrument", display: "swap" });

export const metadata = {
  title: {
    default: "PerFormic — Admissions & Career Consultancy",
    template: "%s · PerFormic",
  },
  description:
    "PerFormic Consultancy Services pairs every student with a dedicated counsellor, shortlists universities that fit their scores and budget, and manages every application deadline.",
  metadataBase: new URL(site),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION, other: process.env.BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } : {} },
  openGraph: {
    title: "PerFormic — Admissions & Career Consultancy",
    description: "Compare universities, courses and entrance exams, and plan your applications with a PerFormic counsellor.",
    siteName: "PerFormic Consultancy Services",
    type: "website",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F7F8FA" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1117" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const language = (await headers()).get('x-performic-locale');
  const locale = ['bn', 'hi'].includes(language) ? language : 'en';
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${inter.variable} ${sora.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <noscript><style>{`main [style*="opacity:0"], main [style*="opacity: 0"] { opacity: 1 !important; transform: none !important; }
          #faq [aria-hidden="true"] { height: auto !important; }
          #faq .lg\\:col-span-8 .hidden { display: contents; }`}</style></noscript>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function() {
              try {
                var readCookie = function(name) {
                  var prefix = name + '=';
                  var parts = document.cookie ? document.cookie.split('; ') : [];
                  for (var i = 0; i < parts.length; i++) {
                    if (parts[i].indexOf(prefix) === 0) return decodeURIComponent(parts[i].slice(prefix.length));
                  }
                  return null;
                };
                var storedTheme = localStorage.getItem('theme') || readCookie('theme');
                if (storedTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                } else {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                }
                var storedLang = localStorage.getItem('performic_lang') || readCookie('performic_lang');
                var basePath = location.pathname.replace(/^\\/(bn|hi)(?=\\/|$)/, '') || '/';
                var isTranslatedRoute = ${JSON.stringify(translated)}.indexOf(basePath) !== -1;
                if (!isTranslatedRoute && document.documentElement.lang === 'en' && ['en', 'bn', 'hi'].includes(storedLang)) {
                  document.documentElement.lang = storedLang;
                }
              } catch (e) {}
            })()`,
          }}
        />
      </head>
      <body className="bg-background font-sans text-text">
        <ThemeProvider>
          <LanguageProvider initialLocale={locale}>
            <AuthProvider>
              <Measurement />
              <Analytics />
              {children}
              <LanguageSelectorModal />
              <Toaster
                richColors
                closeButton
                position="top-right"
                toastOptions={{
                  style: {
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    color: "var(--foreground)",
                    backdropFilter: "blur(14px)",
                  },
                }}
              />
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}