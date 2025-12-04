import { QUEEN_ERC20_BASE_ADDRESS } from "@/config";
import { useEffect, useState } from "react";
import { erc20Abi, formatEther } from "viem";
import { useAccount, useReadContract } from "wagmi";

export const useGuardTokenBalance = () => {
  const { address } = useAccount();
  const [isSufficientBalance, setIsSufficientBalance] =
    useState<boolean>(false);
  const [isLoadingBalance, setIsLoadingBalance] = useState<boolean>(true);

  const { data: balance } = useReadContract({
    abi: erc20Abi,
    address: QUEEN_ERC20_BASE_ADDRESS,
    functionName: "balanceOf",
    args: [address as `0x${string}`],
  });

  useEffect(() => {
    setIsLoadingBalance(true);
    if (balance && parseFloat(formatEther(balance)) > 500) {
      setIsSufficientBalance(true);
    } else {
      setIsSufficientBalance(false);
    }
    setIsLoadingBalance(false);
  }, [balance]);

  return { isSufficientBalance, isLoadingBalance };
};
