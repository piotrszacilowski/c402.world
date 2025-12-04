'use client';
import { AgentAnalysis } from './AgentAnalysis';
import { ButtonShowReasoning } from './ButtonShowReasoning';
import { AgentBadge } from './AgentBadge';
import { type Message } from '@/types/chats';
import { chatAtom } from '@/state/chatState';
import { useAtom } from 'jotai';

interface AgentContentProps {
  message: Message;
}

export const AgentContent = ({ message }: AgentContentProps) => {
  const [chatAtomState, setChatAtomState] = useAtom(chatAtom);

  const showAnalysisHandler = () => {
    setChatAtomState({ showReasoning: true, analysis: message.analysis });
  };

  return (
    <div className="max-w-full w-full py-3 px-4 rounded-lg text-white flex flex-col gap-2">
      <div className="flex w-full justify-between items-center">
        <AgentBadge />

        {message.analysis !== undefined && (
          <ButtonShowReasoning onClick={showAnalysisHandler} />
        )}
      </div>

      <div className="break-words flex flex-col gap-3">
        {message.content.split('\n').map((line, i) => {
          if (!line.trim()) return null;

          const boldRegex = /\*\*(.+?)\*\*/g;
          const linkRegex = /\[(.+?)\]\((.+?)\)/g;
          const headerRegex = /^(#+)\s(.+)/;
          const match = line.match(headerRegex);

          if (match) {
            const level = match[1].length;
            const content = match[2];

            switch (level) {
              case 1:
                return (
                  <h1
                    className="text-xl font-medium text-gray-100 my-0"
                    key={i}
                  >
                    {content}
                  </h1>
                );
              case 2:
                return (
                  <h2
                    className="text-lg font-medium text-gray-100 my-0"
                    key={i}
                  >
                    {content}
                  </h2>
                );
              case 3:
                return (
                  <h3
                    className="text-base font-medium text-gray-100 my-0"
                    key={i}
                  >
                    {content}
                  </h3>
                );
              default:
                return null;
            }
          }

          const parts = line.replace(/^(?:-|\s+-)\s*/, '').split(linkRegex);

          return (
            <p key={i} className="text-gray-100 my-0">
              {parts.map((part, index) => {
                if (index % 3 === 0) {
                  return part
                    .split(boldRegex)
                    .map((subpart, subindex) =>
                      subindex % 2 === 1 ? (
                        <b key={subindex}>{subpart}</b>
                      ) : (
                        subpart
                      )
                    );
                } else if (index % 3 === 1) {
                  return (
                    <a
                      key={index}
                      href={parts[index + 1]}
                      target="_blank"
                      className="md:bg-transparent bg-black text-gray-200 text-sm font-semibold px-3 py-2 border border-gray-700 no-underline"
                    >
                      {part}
                    </a>
                  );
                }
                return null;
              })}
            </p>
          );
        })}
      </div>

      {message.analysis !== undefined && (
        <AgentAnalysis analysis={message.analysis} />
      )}
    </div>
  );
};
