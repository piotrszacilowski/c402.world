import Image from 'next/image';

export function QueenAvatar() {
  return (
    <div className="w-12 h-12">
      <Image
        src="/logo.png"
        alt="c402 Avatar"
        width={256}
        height={256}
        objectFit="contain"
      />
    </div>
  );
}
