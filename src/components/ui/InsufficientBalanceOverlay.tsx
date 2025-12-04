import { QUEEN_ERC20_BASE_ADDRESS } from "@/config";

export const InsufficientBalanceOverlay = () => {
  return (
    <div className="absolute inset-0 flex h-full items-center justify-center bg-transparent backdrop-blur-md text-gray-200 bg-black z-10">
      <div className="flex rounded-xl shadow-2xl max-w-md flex-col gap-3 bg-[#0c0d10] border-gray-700 p-6 sm:border">
        <h3 className="text-lg font-semibold">Insufficient Balance!</h3>
        <p className="text-sm text-gray-200">
          You need at least{" "}
          <span className="font-bold">500,000 $QUEEN tokens</span> to access the
          terminal.
        </p>

        <a
          href={`https://app.uniswap.org/swap?outputCurrency=${QUEEN_ERC20_BASE_ADDRESS}&chain=base`}
          target="_blank"
          className="bg-black border-2 border-gray-700 text-gray-200 px-4 py-2 rounded-md text-sm font-bold text-center"
        >
          Buy $QUEEN
        </a>
      </div>
    </div>
  );
};
