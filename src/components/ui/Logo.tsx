import Image from 'next/image';
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="rounded-lg">
      <Image
        src="/logo.png"
        alt="Logo"
        width={43}
        height={32}
        className="size-8 rounded-lg"
      />
    </Link>
  );
}
