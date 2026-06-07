import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import './globals.css';

export const metadata: Metadata = {
  title: "Sherdor Hotel | Sho'rchi markazidagi 5 yulduzli qulaylik",
  description:
    "Sho'rchi shahridagi eng yaxshi mehmonxona. Doimiy elektr energiyasi, tezkor Wi-Fi, milliy va Yevropa taomlari. Online band qilish mavjud.",
  keywords: ["Sherdor Hotel", "Sho'rchi", "mehmonxona", "hotel", "Surxondaryo", "band qilish"],
  authors: [{ name: 'Sherdor Hotel' }],
  openGraph: {
    title: "Sherdor Hotel | Sho'rchi",
    description: "5 yulduzli qulaylik — Sho'rchi markazida",
    type: 'website',
    locale: 'uz_UZ',
  },
};

export const viewport: Viewport = {
  themeColor: '#020617',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cinzel:wght@400;500;600;700&family=Raleway:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-midnight text-slate-200 font-body antialiased overflow-x-hidden">
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: 'rgba(10, 22, 40, 0.98)',
              border: '1px solid rgba(250, 204, 21, 0.3)',
              color: '#e2e8f0',
              fontFamily: 'Raleway, sans-serif',
              fontSize: '14px',
              borderRadius: '12px',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 0 30px rgba(250, 204, 21, 0.1)',
            },
            success: {
              iconTheme: {
                primary: '#FACC15',
                secondary: '#020617',
              },
            },
            error: {
              iconTheme: {
                primary: '#EF4444',
                secondary: '#020617',
              },
            },
          }}
        />
      </body>
    </html>
  );
}
