import { ConnectButton } from './ConnectButton';
// import { NewChatButton } from './NewChatButton';
import { Logo } from '../ui/Logo';

export function Header() {
  return (
    <div className="flex items-center w-full px-8 py-4 justify-between">
      <Logo />

      <div className="flex gap-2 items-center">
        <ConnectButton />
      </div>
    </div>
  );
}
