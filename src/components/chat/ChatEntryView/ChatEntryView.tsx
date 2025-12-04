import { ChatPredefinedMessages } from './ChatPredefinedMessages/ChatPredefinedMessages';
// import Image from 'next/image';

export const ChatEntryView = ({
  setInput,
}: // sendMessage,
{
  setInput: (input: string) => void;
  // sendMessage: () => Promise<void>;
}) => {
  return (
    <div className="flex flex-col items-center mx-auto overflow-hidden w-full">
      <ChatPredefinedMessages
        setInput={setInput}
        // sendMessage={sendMessage}
      />
    </div>
  );
};
