import type { Metadata, Viewport } from 'next';
import {
  Noto_Sans_Sinhala,
  Plus_Jakarta_Sans,
  Fraunces,
} from 'next/font/google';
import './globals.css';
import { CONTACT, TEACHER_INFO } from '@/data/site-data';

const notoSinhala = Noto_Sans_Sinhala({
  subsets: ['sinhala', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sinhala',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans-en',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://madura2003.github.io/madura';

export const viewport: Viewport = {
  themeColor: '#123D32',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${TEACHER_INFO.nameSi} | A/L Geography – ${TEACHER_INFO.slogan}`,
  description:
    'මධුර කෝකිල (BSc Hons in GIS – University of Peradeniya) – අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව (සිංහල මාධ්‍යය). 2027/2028/2029 Theory, Revision සහ Paper Class. සරසවි අකුරැස්ස, The Best කොටපොල සහ Online දිවයින පුරා.',
  keywords: [
    'Madura Kokila',
    'මධුර කෝකිල',
    'A/L Geography',
    'උසස් පෙළ භූගෝල විද්‍යාව',
    'Sinhala Medium Geography',
    'GIS University of Peradeniya',
    'හීන අස්වද්දන GEO පන්තිය',
    'Geography Akuressa',
    'Geography Kotapola',
    'Online Geography Sri Lanka',
  ],
  authors: [{ name: `${TEACHER_INFO.nameEn} (${TEACHER_INFO.nameSi})` }],
  creator: TEACHER_INFO.nameEn,
  openGraph: {
    type: 'website',
    locale: 'si_LK',
    url: siteUrl,
    siteName: `${TEACHER_INFO.nameSi} – A/L Geography`,
    title: `${TEACHER_INFO.slogan} | ${TEACHER_INFO.nameSi}`,
    description:
      'අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව (සිංහල මාධ්‍යය) – BSc (Hons) in Geographical Information Science (GIS), University of Peradeniya.',
    images: [
      {
        url: `${siteUrl}/images/teacher/madura-hero.jpg`,
        width: 1330,
        height: 1182,
        alt: `${TEACHER_INFO.nameSi} – A/L Geography`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${TEACHER_INFO.slogan} | ${TEACHER_INFO.nameSi}`,
    description:
      'අ.පො.ස. උසස් පෙළ භූගෝල විද්‍යාව – සිංහල මාධ්‍යය | BSc (Hons) in GIS, University of Peradeniya',
    images: [`${siteUrl}/images/teacher/madura-hero.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: TEACHER_INFO.nameEn,
    alternateName: TEACHER_INFO.nameSi,
    jobTitle: 'Advanced Level Geography Teacher',
    description: TEACHER_INFO.bioParagraph1,
    telephone: '+94770838650',
    image: `${siteUrl}/images/teacher/madura-hero.jpg`,
    url: siteUrl,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: TEACHER_INFO.university,
    },
    knowsAbout: ['Geography', 'Geographical Information Science (GIS)'],
    sameAs: [CONTACT.youtubeUrl, CONTACT.tiktokUrl],
  };

  return (
    <html
      lang="si"
      className={`${notoSinhala.variable} ${plusJakarta.variable} ${fraunces.variable}`}
    >
      <body className="font-sinhala bg-ivory text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
