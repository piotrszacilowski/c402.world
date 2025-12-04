import Link from 'next/link';
import { IoIosFlash } from 'react-icons/io';
import Image from 'next/image';
import Marquee from 'react-fast-marquee';

const PARTNERS = [
  '/logos/coinbase.png',
  '/logos/x402.png',
  '/logos/solana.png',
  '/logos/dexscreener.png',
  '/logos/coinbase.png',
  '/logos/x402.png',
  '/logos/solana.png',
  '/logos/dexscreener.png',
  '/logos/coinbase.png',
  '/logos/x402.png',
  '/logos/solana.png',
  '/logos/dexscreener.png',
  '/logos/coinbase.png',
  '/logos/x402.png',
  '/logos/solana.png',
  '/logos/dexscreener.png',
];

const FEATURES = [
  {
    title: 'x402 Standard',
    description:
      'Use the x402 standard to enable your AI Agents to interact with the terminal.',
    icon: '/cards/terminal.png',
  },
  {
    title: 'Yield Recommendations',
    description: 'Ask our agent for yield recommendations.',
    icon: '/cards/vaults.png',
  },
  {
    title: 'Token Analysis',
    description:
      'Our agent performs the token analysis using the various data sources, like news, social media, on-chain data and more.',
    icon: '/cards/perp.png',
  },
];

export default function Home() {
  return (
    <div className="max-w-[1200px] w-full mx-auto pt-8 relative">
      <div className="w-full my-8 flex flex-col gap-16">
        <div className="flex flex-col gap-4 max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-7xl font-bold text-gray-100">
            AI-Powered, Yield & Trading Agent
          </h1>

          <p className="text-lg text-gray-300 mb-4">
            Try our AI-powered agent for optimizing your yield and trading today
            using x402 standard.
          </p>

          <div className="flex flex-wrap gap-2 justify-center">
            <button className="bg-white text-black px-4 py-3 font-medium flex items-center gap-1">
              <IoIosFlash />
              Try x402
            </button>
            <Link
              href="/chat"
              className="bg-black text-white text-sm flex items-center justify-center px-4 py-3"
            >
              Chat with Agent
            </Link>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Marquee
            className="flex items-center w-full z-[5]"
            play={true}
            pauseOnHover={true}
            speed={50}
            loop={0}
            gradient={false}
          >
            {PARTNERS.map((partner) => (
              <Image
                src={partner}
                alt="Partner Logo"
                width={100}
                height={100}
                className="mx-2 !text-white grayscale z[5]"
              />
            ))}
          </Marquee>
          {/* </div> */}

          <div className="grid grid-cols-3 gap-6 mt-8">
            {FEATURES.map((feature, index) => (
              // <ElectricBorder
              //   key={feature.title}
              //   className="h-full flex flex-col items-center text-center gap-4 text-white p-8 transition-all duration-300 bg-black/50"
              // >
              <div
                key={index}
                className="h-full flex flex-col items-center text-center gap-2 text-white p-8 transition-all duration-300 bg-black/50"
              >
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={256}
                  height={100}
                  className="mx-auto"
                />
                <h3 className="text-2xl font-medium text-gray-200 my-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-center leading-relaxed">
                  {feature.description}
                </p>
              </div>
              // </ElectricBorder>
            ))}
          </div>
        </div>
      </div>
      {/*
      <div className="absolute bottom-20 right-20">
        <CircularText
          text="REACT*BITS*COMPONENTS*"
          onHover="speedUp"
          spinDuration={20}
          className="text-base text-white"
        />
      </div> */}
    </div>
  );
}
