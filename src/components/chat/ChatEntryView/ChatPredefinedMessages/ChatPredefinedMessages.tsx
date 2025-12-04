const PREDEFINED_MESSAGES = [
  {
    question:
      'Analyze the CELO token. What is the key risks associated with investing in CELO?',
  },
  {
    question: 'Where is the highest APY for USDC on CELO chain?',
  },
];

export const ChatPredefinedMessages = ({
  setInput,
}: // sendMessage,
{
  setInput: (input: string) => void;
  // sendMessage: () => Promise<void>;
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
      {PREDEFINED_MESSAGES.map((msg, i) => (
        <button
          key={i}
          className="relative overflow-hidden group  flex p-[16px]
          shadow-md
          transition-all duration-300 hover:text-white cursor-pointer
          text-left
          z-10 items-start gap-3 text-[#F5E9E6C2]/80 border border-white/10 bg-black"
          onClick={async () => {
            setInput(msg.question);
            // await sendMessage();
          }}
        >
          {msg.question}
        </button>
      ))}
    </div>
  );
};
