import { FaArrowLeft } from 'react-icons/fa';

interface BackButtonProps {
  onClick: () => void;
}

export function BackButton({ onClick }: BackButtonProps) {
  return (
    <div className="md:flex hidden absolute top-16 left-2 md:relative md:top-0 md:left-0 md:p-0 p-2 bg-gradient-to-r from-transparent via-[#0c0d10]/50 to-transparent backdrop-blur-sm max-w-fit mr-auto z-50 ">
      <button
        onClick={onClick}
        className="md:bg-transparent bg-black text-gray-200 text-sm font-semibold flex gap-2 items-center px-3 py-2 border border-gray-700 mr-auto md:mb-3 mb-0"
      >
        <FaArrowLeft className="w-4 h-4" /> Back
      </button>
    </div>
  );
}
