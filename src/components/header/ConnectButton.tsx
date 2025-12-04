'use client';

import { formatAddress } from '@/utils/format';
import { usePrivy } from '@privy-io/react-auth';
import { useAccount, useDisconnect } from 'wagmi';

export function ConnectButton() {
  const { connectWallet, logout } = usePrivy();
  const { address } = useAccount();
  const { disconnect } = useDisconnect();

  if (!address) {
    return (
      <button
        className="bg-black text-white text-sm flex items-center justify-center gap-1 px-4 py-2"
        onClick={() => connectWallet()}
      >
        Connect
      </button>
    );
  }

  return (
    <button
      onClick={() => {
        disconnect();
        logout();
      }}
      className="bg-black text-white text-sm px-4 py-3"
    >
      {formatAddress(address ?? '')}
    </button>
  );
}
