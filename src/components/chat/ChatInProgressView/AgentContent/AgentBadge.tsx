import Image from 'next/image';

interface AgentBadgeProps {
  name?: string;
}

export const AgentBadge = ({ name = 'c402' }: AgentBadgeProps) => {
  return (
    <div className="rounded-full text-gray-200 flex items-center gap-2 pr-3">
      <Image src="/logo.png" alt="c402 logo" width={16} height={16} />

      <p className="text-sm font-semibold">{name}</p>
    </div>
  );
};
