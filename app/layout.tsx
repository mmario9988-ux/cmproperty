import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/shared/Navbar';
import { Footer } from '@/components/shared/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  // ✅ Change this to your real domain later if you buy one (e.g., https://www.cmproperty.com)
  metadataBase: new URL('https://cmproperty.vercel.app'),

  title: {
    default: 'รวมบ้านเช่าและขาย เชียงใหม่ | CmProperty',
    template: '%s | CmProperty เชียงใหม่',
  },
  description: 'เว็บไซต์ค้นหาอสังหาริมทรัพย์อันดับ 1 ในเชียงใหม่ บริการจัดหาบ้านเช่า คอนโด ที่ดิน พร้อมบริการยื่นกู้สินเชื่อฟรี โดยทีมงานมืออาชีพ',
  keywords: ['บ้านเช่าเชียงใหม่', 'ขายบ้านเชียงใหม่', 'คอนโดเชียงใหม่', 'ที่ดินเชียงใหม่', 'Chiang Mai Real Estate', 'House for rent Chiang Mai'],

  openGraph: {
    title: 'รวมบ้านเช่าและขาย เชียงใหม่ | CmProperty',
    description: 'ค้นหาบ้านในฝัน ทำเลดี ราคาคุ้มค่า พร้อมบริการครบวงจร',
    url: 'https://cmproperty.vercel.app',
    siteName: 'CmProperty',
    images: [
      {
        url: '/og-image.jpg', // You can add an image named 'og-image.jpg' in public folder later
        width: 1200,
        height: 630,
      },
    ],
    locale: 'th_TH',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
