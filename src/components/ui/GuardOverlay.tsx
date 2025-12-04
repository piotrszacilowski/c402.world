// import { InsufficientBalanceOverlay } from './InsufficientBalanceOverlay';
import { WalletGuardOverlay } from './WalletGuardOverlay';
// import { WhitelistedUserOverlay } from './WhitelistedUserOverlay';
// import { useWhitelistedUser } from '@/hooks/useWhitelistedUser';
// import { useGuardTokenBalance } from '@/hooks/useGuardTokenBalance';
import { SwitchChain } from './SwitchChain';
import { useCorrectChain } from '@/hooks/chain';
import { useAccount } from 'wagmi';
import { useEffect, useState } from 'react';

export const GuardOverlay = () => {
  const { isConnected, address } = useAccount();
  const [showOverlay, setShowOverlay] = useState(false);
  // const { isWhitelistedUser } = useWhitelistedUser();
  // const { isSufficientBalance } = useGuardTokenBalance();
  const { isCorrectChain } = useCorrectChain();
  console.log({ isConnected, address });

  useEffect(() => {
    if (!address || !isConnected) {
      const timer = setTimeout(() => {
        setShowOverlay(true);
      }, 500);

      return () => clearTimeout(timer);
    } else {
      setShowOverlay(false);
    }
  }, [address, isConnected]);

  // // if (isLoadingWhitelistedUser) return <Loader />;
  // if (!isWhitelistedUser) {
  //   setTimeout(() => {
  //     return <WhitelistedUserOverlay />;
  //   }, 500);
  // }

  // // if (isLoadingBalance) return <Loader />;
  // if (!isSufficientBalance) {
  //   setTimeout(() => {
  //     return <InsufficientBalanceOverlay />;
  //   }, 500);
  // }

  if (showOverlay) {
    return <WalletGuardOverlay />;
  }

  if (isConnected && !isCorrectChain) {
    return <SwitchChain />;
  }
};
