export const WhitelistedUserOverlay = () => {
  return (
    <div className="absolute inset-0 flex h-full items-center justify-center bg-transparent backdrop-blur-md text-gray-200 bg-black z-30">
      <div className="flex rounded-xl shadow-2xl max-w-md flex-col gap-3 bg-[#0c0d10] border-gray-700 p-6 sm:border">
        <h3 className="text-lg font-semibold">You are not whitelisted!</h3>
        <p className="text-sm text-gray-200">
          To access the terminal, you need to be whitelisted.
        </p>

        <a
          href="https://google.com"
          target="_blank"
          className="bg-black border-2 border-gray-700 text-gray-200 px-4 py-2 rounded-md text-sm font-bold text-center"
        >
          Fill the form
        </a>
      </div>
    </div>
  );
};
