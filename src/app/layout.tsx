import type { Metadata, Viewport } from 'next';
import StoreHydrator from '@/components/StoreHydrator';
import Toast from '@/components/Toast';
import Tooltip from '@/components/Tooltip';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'PickFlow – Warehouse picking', template: '%s · PickFlow' },
  description: 'Warehouse order picking, ERP integration and productivity for food distribution.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f4f6fa' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1120' },
  ],
};

/** Applies the saved theme before first paint so there's no flash. */
const themeScript = `try{var t=localStorage.getItem('pf-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <StoreHydrator />
        {children}
        <Toast />
        <Tooltip />
      </body>
    </html>
  );
}
