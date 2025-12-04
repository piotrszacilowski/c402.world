import Providers from '@/components/providers/Providers';
import { Header } from '@/components/header/header';
import { Geist, Geist_Mono } from 'next/font/google';
import type { Metadata } from 'next';

import './globals.css';
import DarkVeil from '@/components/DarkVeil';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'c402 | Terminal',
  description: 'c402 DeFAI Terminal for Celo Ecosystem.',
  icons: {
    icon: '/logo.png',
  },
  // openGraph: {
  //   images: '/og-image.png',
  // },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Providers>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-black`}
        >
          <main className="flex flex-col grow min-h-screen items-center w-full overflow-hidden relative selection:bg-[#ac4c35] selection:text-white">
            <Header />
            {children}

            <div className="absolute top-0 left-1/2 -translate-x-1/2 bottom-0 -z-10 pointer-events-none max-w-screen w-full">
              <DarkVeil />

              {/* <FaultyTerminal
                scale={1.5}
                gridMul={[2, 1]}
                digitSize={1.2}
                timeScale={1}
                pause={false}
                scanlineIntensity={1}
                glitchAmount={1}
                flickerAmount={1}
                noiseAmp={1}
                chromaticAberration={0}
                dither={0}
                curvature={0}
                tint="#fff"
                mouseReact={true}
                mouseStrength={0.5}
                pageLoadAnimation={true}
                brightness={0.15}
              /> */}
            </div>

            {/* <div className="absolute top-0 left-1/2 -translate-x-1/2 bottom-0 -z-10 pointer-events-none w-[1440px]">
              <div className="absolute top-[-200px] left-[-220px] w-[400px] h-[1180px] bg-gradient-to-r from-gray-600 via-gray-800 to-gray-900 pointer-events-none rotate-[40deg] -z-10 blur-[220px] rounded-full opacity-80" />
              <div className="absolute top-[-200px] left-[1120px] w-[300px] h-[1180px] bg-gradient-to-r from-gray-600 via-gray-800 to-gray-900 pointer-events-none rotate-[40deg]  -z-10 blur-[220px] rounded-[700px] opacity-80 " />
            </div> */}
          </main>
        </body>
      </Providers>
    </html>
  );
}
