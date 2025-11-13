
import React, { useState, useRef, useEffect } from 'react';
import { ArrowUpIcon, GlobeIcon, PaperclipIcon, ChevronDownIcon } from './Icons';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSendMessage(input);
      setInput('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading) {
        e.preventDefault();
        handleSubmit(e);
    }
  };

  return (
    <div className="pointer-events-auto w-full">
      <div className="pointer-events-none min-w-0 overflow-hidden rounded-t-[20px] bg-[var(--chat-input-background)] p-2 pb-0 backdrop-blur-lg">
        <form onSubmit={handleSubmit} className="text-secondary-foreground pb-safe-offset-3 dark:bg-secondary/4.5 dark:outline-chat-background/40 pointer-events-auto relative flex w-full min-w-0 flex-col items-stretch gap-2 rounded-t-xl border border-b-0 border-white/70 bg-[var(--chat-input-background)] px-3 pt-3 outline-8 outline-[var(--chat-input-gradient)]/50 outline-solid max-sm:pb-6 sm:max-w-3xl dark:border-[hsl(0,100%,83%)]/4">
          <div className="flex min-w-0 grow flex-row items-start">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message here..."
              className="text-foreground placeholder:text-secondary-foreground/60 w-full min-w-0 resize-none bg-transparent text-base leading-6 outline-none disabled:opacity-0"
              aria-label="Message input"
              rows={1}
              style={{ maxHeight: '200px' }}
              disabled={isLoading}
            />
          </div>
          <div className="@container mt-2 -mb-px flex w-full min-w-0 flex-row-reverse justify-between">
            <div className="-mt-0.5 -mr-0.5 flex shrink-0 items-center justify-center gap-2" aria-label="Message actions">
              <button
                type="submit"
                className="focus-visible:ring-ring inline-flex items-center justify-center gap-2 text-sm whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 dark:bg-primary/20 dark:disabled:hover:bg-primary/20 dark:disabled:active:bg-primary/20 bg-[rgb(162,59,103)] font-semibold shadow-sm hover:bg-[#d56698] active:bg-[rgb(162,59,103)] disabled:hover:bg-[rgb(162,59,103)] disabled:active:bg-[rgb(162,59,103)] dark:hover:bg-pink-800/70 dark:active:bg-pink-800/40 size-9 relative rounded-lg p-2 text-pink-50"
                aria-label="Send message"
                disabled={isLoading || !input.trim()}
              >
                <ArrowUpIcon className="size-5!" />
              </button>
            </div>
            <div className="flex min-w-0 flex-1 items-center gap-2 pr-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="min-w-0 flex-1">
                  <button className="focus-visible:ring-ring justify-center font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 hover:bg-muted/40 hover:text-foreground disabled:hover:text-foreground/50 disabled:hover:bg-transparent h-8 rounded-md text-xs relative flex max-w-[128px] min-w-0 items-center gap-1 px-1 py-1.5 @sm:gap-2 @sm:px-2 @md:max-w-none text-muted-foreground" type="button">
                    <div className="min-w-0 flex-1 text-left text-sm font-medium">
                      <div className="truncate">Gemini 2.5 Flash</div>
                    </div>
                    <ChevronDownIcon className="right-0 size-4" />
                  </button>
                </div>
                <div className="shrink-0">
                  <button className="focus-visible:ring-ring inline-flex items-center justify-center font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 hover:bg-muted/40 hover:text-foreground disabled:hover:text-foreground/50 disabled:hover:bg-transparent text-xs border-secondary-foreground/10 text-muted-foreground h-8 gap-2 rounded-full border border-solid px-2 @sm:px-2.5" type="button">
                    <GlobeIcon className="h-4 w-4" />
                    <span className="hidden @md:block">Search</span>
                  </button>
                </div>
                <div className="shrink-0">
                  <button className="focus-visible:ring-ring inline-flex items-center justify-center font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 hover:bg-muted/40 hover:text-foreground disabled:hover:text-foreground/50 disabled:hover:bg-transparent text-xs py-1.5 border-secondary-foreground/10 text-muted-foreground h-8 gap-2 rounded-full border border-solid px-2 @sm:px-2.5" type="button">
                    <PaperclipIcon className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
