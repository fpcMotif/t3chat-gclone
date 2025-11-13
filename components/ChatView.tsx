
import React, { useEffect, useRef, useState } from 'react';
import { Message } from '../types';
import { ChatInput } from './ChatInput';
import { SparklesIcon, NewspaperIcon, CodeIcon, GraduationCapIcon, ChevronDownIcon } from './Icons';

interface ChatViewProps {
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
}

const InitialPrompts: React.FC<{ onPromptClick: (prompt: string) => void }> = ({ onPromptClick }) => {
    const prompts = [
        { icon: <SparklesIcon />, label: "Create", suggestion: "How does AI work?" },
        { icon: <NewspaperIcon />, label: "Explore", suggestion: "Are black holes real?" },
        { icon: <CodeIcon />, label: "Code", suggestion: "How many Rs are in the word \"strawberry\"?" },
        { icon: <GraduationCapIcon />, label: "Learn", suggestion: "What is the meaning of life?" },
    ];
    return (
        <div className="flex h-full min-h-[calc(100vh-20rem)] items-start justify-center">
            <div className="animate-in fade-in-50 zoom-in-95 w-full space-y-6 px-2 pt-[calc(max(15vh,2.5rem))] duration-300">
                <h2 className="text-3xl font-semibold text-center text-[var(--color-heading)]">How can I help you?</h2>
                <div className="flex flex-row flex-wrap gap-2.5 text-sm max-sm:justify-evenly">
                    {prompts.map((p, i) => (
                         <button key={i} onClick={() => onPromptClick(p.suggestion)} className="focus-visible:ring-ring justify-center text-sm whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 bg-primary text-primary-foreground disabled:hover:bg-primary shadow-sm hover:bg-pink-600/90 h-9 outline-secondary/70 data-[selected=false]:bg-secondary/30 data-[selected=false]:text-secondary-foreground/90 data-[selected=false]:hover:bg-secondary flex items-center gap-1 rounded-xl px-5 py-2 font-semibold outline-1 backdrop-blur-xl data-[selected=false]:outline-solid max-sm:size-16 max-sm:flex-col sm:gap-2 sm:rounded-full">
                            {p.icon}
                            <div>{p.label}</div>
                        </button>
                    ))}
                </div>
                 <div className="text-foreground flex flex-col">
                    {prompts.map((p, i) => (
                        <div key={i} className="border-secondary/40 flex items-start gap-2 border-t py-1 first:border-none">
                            <button onClick={() => onPromptClick(p.suggestion)} className="text-secondary-foreground hover:bg-secondary/50 w-full rounded-md py-2 text-left sm:px-3">
                                <span>{p.suggestion}</span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};


export const ChatView: React.FC<ChatViewProps> = ({ messages, isLoading, onSendMessage }) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
        el.scrollTop = el.scrollHeight;
    }
  }, [messages]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (el) {
      const isScrolledUp = el.scrollHeight - el.scrollTop > el.clientHeight + 100;
      setShowScrollButton(isScrolledUp);
    }
  };

  const scrollToBottom = () => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className="absolute top-0 bottom-0 w-full print:static print:h-auto print:overflow-visible">
       <div id="chat-scroll-container" ref={scrollRef} onScroll={handleScroll} className="absolute inset-0 overflow-y-scroll pt-8 sm:pt-3.5" style={{ scrollPaddingBottom: '304px', scrollbarGutter: 'stable' }}>
          <div role="log" className="pt-safe-offset-10 mx-auto flex w-full max-w-3xl flex-col space-y-8 px-4 pb-10 print:space-y-0 print:pt-0">
            {messages.length === 0 ? (
                <InitialPrompts onPromptClick={onSendMessage} />
            ) : (
              messages.map((msg, index) => (
                <div key={index} className={`flex flex-col gap-2 ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div className={`rounded-lg px-4 py-2 max-w-[85%] whitespace-pre-wrap ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-card text-card-foreground'}`}>
                    {msg.content}
                    {isLoading && msg.role === 'model' && index === messages.length -1 && <span className="animate-pulse">...</span>}
                  </div>
                </div>
              ))
            )}
          </div>
       </div>

        <div className="pointer-events-none absolute bottom-0 z-10 w-full px-2">
            <div className="relative mx-auto flex w-full max-w-3xl flex-col items-center">
            {showScrollButton && (
                <div className="flex justify-center pb-4">
                    <button onClick={scrollToBottom} className="focus-visible:ring-ring justify-center font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border-secondary/40 text-secondary-foreground/70 hover:bg-secondary pointer-events-auto flex items-center gap-2 rounded-full border bg-[var(--chat-overlay)] backdrop-blur-xl h-8 px-3 text-xs">
                        <span className="pb-0.5">Scroll to bottom</span>
                        <ChevronDownIcon className="-mr-1 h-4 w-4" />
                    </button>
                </div>
            )}
            <ChatInput onSendMessage={onSendMessage} isLoading={isLoading} />
            </div>
        </div>
    </div>
  );
};
