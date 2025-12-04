'use client';

import Chat from '@/components/chat/Chat';
import { GuardOverlay } from '@/components/ui/GuardOverlay';

export default function Home() {
  return (
    <div className="w-full min-h-[calc(100vh-var(--headerHeight))] h-full">
      <GuardOverlay />

      <Chat />
    </div>
  );
}
