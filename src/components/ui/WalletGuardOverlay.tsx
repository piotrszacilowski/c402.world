import { usePrivy } from '@privy-io/react-auth';

export const WalletGuardOverlay = () => {
  const { connectWallet } = usePrivy();

  return (
    <div className="absolute inset-0 flex h-full items-center justify-center bg-transparent backdrop-blur-md text-gray-200 bg-black z-[99999]">
      <div className="flex flex-col gap-6 items-center justify-center  max-w-[430px] w-full p-8 border border-white/20 bg-[#0A0A0A]/50">
        <img src="/lock.png" alt="c402 Lock" className="w-auto h-16" />

        <div className="flex flex-col gap-3">
          <h1 className="text-white text-xl font-medium text-center">
            Your wallet is the key,
            <br /> our AI is the weapon.
          </h1>

          <p className="text-sm text-center text-[#F5E9E6C2]/80">
            Connect you wallet to experience Beta c402 DeFAI Terminal and
            explore Celo with our tool.
          </p>
        </div>

        <button
          onClick={connectWallet}
          className="bg-[#F6ECEF] px-4 py-4 text-[#070303] font-medium w-full"
        >
          Connect Wallet
        </button>
      </div>
    </div>
  );
};
