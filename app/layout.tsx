import type { Metadata } from 'next';
import './globals.css';
import { ClientShell } from '../components/ClientShell';

export const metadata: Metadata = {
  title: 'The Kreme Cakery | Haute Pâtisserie & Bespoke Cake Atelier · Delhi NCR',
  description:
    '100% Pure Vegetarian & Eggfree french haute pâtisserie, artisanal entremets, festive hampers, and celebration cakes in Delhi NCR.',
  icons: {
    icon: '/assets/logo/TKCLogo1.jpeg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              @font-face {
                font-family: 'Isidora Sans Alt';
                font-style: normal;
                font-weight: 400;
                font-display: swap;
                src: url('https://bkmedia.bakingo.com/ssr-static/IsidoraSansAlt-Regular.woff2') format('woff2');
              }
              @font-face {
                font-family: 'Isidora Sans Alt';
                font-style: normal;
                font-weight: 500;
                font-display: swap;
                src: url('https://bkmedia.bakingo.com/ssr-static/IsidoraSansAlt-Medium.woff2') format('woff2');
              }
              @font-face {
                font-family: 'Isidora Sans Alt';
                font-style: normal;
                font-weight: 600;
                font-display: swap;
                src: url('https://bkmedia.bakingo.com/ssr-static/IsidoraSansAlt-SemiBold.woff2') format('woff2');
              }
              @font-face {
                font-family: 'Isidora Sans Alt';
                font-style: normal;
                font-weight: 700;
                font-display: swap;
                src: url('https://bkmedia.bakingo.com/ssr-static/IsidoraSansAlt-Bold.woff2') format('woff2');
              }
            `,
          }}
        />
      </head>
      <body className="bg-[#D1C7B8] text-[#444444] antialiased selection:bg-[#C8B9AA] selection:text-[#444444] overflow-x-clip min-w-0">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
