
import React from 'react';
import { T3Logo, LoginIcon, SearchIcon } from './Icons';

type SidebarState = 'expanded' | 'icon' | 'offcanvas';

interface SidebarProps {
  sidebarState: SidebarState;
  setSidebarState: React.Dispatch<React.SetStateAction<SidebarState>>;
  onNewChat: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ sidebarState, onNewChat }) => {
    
  const getCollapsibleState = () => {
    if (window.innerWidth < 768) return 'offcanvas';
    return sidebarState;
  }

  return (
    <div
      className="text-sidebar-foreground group peer hidden md:block"
      data-state={sidebarState === 'expanded' ? 'expanded' : 'collapsed'}
      data-collapsible={getCollapsibleState()}
      data-variant="inset"
      data-side="left"
    >
      <div className="ease-snappy relative h-svh w-[var(--sidebar-width)] bg-transparent group-data-[collapsible=icon]:w-[var(--sidebar-width-icon)] group-data-[collapsible=offcanvas]:w-0 transition-[width]"></div>
      <div
        className="ease-snappy fixed inset-y-0 hidden h-svh w-[var(--sidebar-width)] transition-[transform,opacity] md:flex left-0 group-data-[collapsible=offcanvas]:-translate-x-[var(--sidebar-width)] p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+1rem+2px)] group z-50 border-none"
      >
        <div data-sidebar="sidebar" className="group-data-[variant=floating]:border-sidebar-border flex h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:shadow-sm">
          <div data-sidebar="header" className="flex flex-col gap-2 pt-safe! relative m-1 mb-0 space-y-1 p-0">
            <h1 className="text-muted-foreground flex h-8 shrink-0 items-center justify-center text-lg transition-opacity delay-75 duration-75">
              <a className="text-foreground relative flex h-8 w-24 items-center justify-center text-sm font-semibold" href="#">
                <div className="flex h-3.5 items-center justify-center gap-1 select-none">
                  <T3Logo className="size-full text-[var(--wordmark-color)]" />
                </div>
              </a>
            </h1>
            <div className="px-1">
              <button
                onClick={onNewChat}
                className="focus-visible:ring-ring inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 text-primary-foreground dark:bg-primary/20 dark:disabled:hover:bg-primary/20 dark:disabled:active:bg-primary/20 rounded-lg bg-[rgb(162,59,103)] p-2 font-semibold shadow-sm hover:bg-[#d56698] active:bg-[rgb(162,59,103)] disabled:hover:bg-[rgb(162,59,103)] disabled:active:bg-[rgb(162,59,103)] dark:hover:bg-pink-800/70 dark:active:bg-pink-800/40 h-9 px-4 py-2 w-full text-sm select-none"
              >
                <span className="w-full text-center select-none group-data-[collapsible=icon]:hidden">New Chat</span>
              </button>
            </div>
            <div className="border-chat-border border-b px-3 group-data-[collapsible=icon]:hidden">
              <div className="flex items-center">
                <SearchIcon className="text-muted-foreground mr-3 -ml-[3px] size-4! min-w-4" />
                <input
                  role="searchbox"
                  aria-label="Search threads"
                  placeholder="Search your threads..."
                  className="text-foreground placeholder-muted-foreground/50 w-full bg-transparent py-2 text-sm placeholder:select-none focus:outline-hidden"
                />
              </div>
            </div>
          </div>
          <div data-sidebar="content" className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden small-scrollbar scroll-shadow relative pb-2">
            {/* Chat history would go here */}
          </div>
          <div data-sidebar="footer" className="flex flex-col gap-2 m-0 p-2 pt-0">
            <a href="#" className="text-muted-foreground hover:bg-sidebar-accent flex w-full items-center gap-4 rounded-lg p-4 select-none">
              <LoginIcon className="size-4" />
              <span className="group-data-[collapsible=icon]:hidden">Login</span>
            </a>
          </div>
          <div className="absolute top-0 right-0 h-full w-2 cursor-col-resize"></div>
        </div>
      </div>
    </div>
  );
};
