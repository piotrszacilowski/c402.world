"use client";

import Chat from "@/components/chat/Chat";
import { GuardOverlay } from "@/components/ui/GuardOverlay";
import { use } from "react";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);

  return (
    <div className="w-full min-h-[calc(100vh-54px)] h-full">
      <GuardOverlay />

      <Chat chatId={id} />
    </div>
  );
}
