
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { Header } from './components/Header';
import { Message } from './types';
import { sendMessageStream } from './services/geminiService';
import { Chat } from '@google/genai';

type Theme = 'light' | 'dark' | 'boring-light' | 'boring-dark';
type SidebarState = 'expanded' | 'icon' | 'offcanvas';

const themes: Record<Theme, Record<string, string>> = {
  light: {
    '--background': '#f2e1f4', '--foreground': '#501854', '--card': '#faf3fb', '--card-foreground': '#454554', '--popover': '#fff', '--popover-foreground': '#501854', '--primary': '#e33f86', '--primary-foreground': '#fff', '--secondary': '#f1c4e6', '--secondary-foreground': '#77347c', '--muted': '#eaa7cb', '--muted-foreground': '#ac1668', '--accent': '#f1c4e6', '--accent-foreground': '#454554', '--destructive': '#f7086c', '--destructive-foreground': '#fff', '--border': '#eee1ed', '--input': '#e7c1dc', '--ring': '#db2777', '--sidebar-background': '#ead0ef', '--sidebar-foreground': '#454554', '--sidebar-accent': '#f8f8f7', '--sidebar-accent-foreground': '#454554', '--sidebar-border': '#eceae9', '--gradient-noise-top': '#f3e6f5', '--color-heading': '#560f2b', '--chat-border': '#efbdeb', '--chat-background': '#fdf7fd', '--chat-accent': '#f5ecf9', '--chat-input-gradient': '#fbccff', '--chat-input-background': 'hsla(270,0%,100%,.1)', '--chat-overlay': 'hsla(309,63%,92%,.72)', '--wordmark-color': '#ca0277',
  },
  dark: {
    '--background': '#21141e', '--foreground': '#f9f8fb', '--card': '#0b080b', '--card-foreground': '#f4f4f5', '--popover': '#100a0e', '--popover-foreground': '#f8f1f5', '--primary': '#a3004c', '--primary-foreground': '#fbd0e8', '--secondary': '#362d3d', '--secondary-foreground': '#d4c7e1', '--muted': '#423a45', '--muted-foreground': '#e7d0dd', '--accent': '#463753', '--accent-foreground': '#f8f1f5', '--destructive': '#9d174d', '--destructive-foreground': '#fff', '--border': '#27242c', '--input': '#302029', '--ring': '#db2777', '--sidebar-background': '#131314', '--sidebar-foreground': '#f4f4f5', '--sidebar-accent': '#261922', '--sidebar-accent-foreground': '#f4f4f5', '--sidebar-border': '#000', '--gradient-noise-top': '#1a1419', '--color-heading': '#c46095', '--chat-border': '#322028', '--chat-background': '#1f1a24', '--chat-accent': 'rgba(26,21,30,.86)', '--chat-input-gradient': '#432d48', '--chat-input-background': 'hsla(270,10%,20%,.4)', '--chat-overlay': 'hsla(270,12%,16%,.71)', '--wordmark-color': '#e3bad1',
  },
  'boring-light': {
    '--background': '#ffffff', '--foreground': '#000000', '--card': '#f5f5f5', '--card-foreground': '#000000', '--popover': '#ffffff', '--popover-foreground': '#000000', '--primary': '#000000', '--primary-foreground': '#ffffff', '--secondary': '#e5e5e5', '--secondary-foreground': '#000000', '--muted': '#e5e5e5', '--muted-foreground': '#555555', '--accent': '#f5f5f5', '--accent-foreground': '#000000', '--destructive': '#dc2626', '--destructive-foreground': '#ffffff', '--border': '#e5e5e5', '--input': '#e5e5e5', '--ring': '#a0a0a0', '--sidebar-background': '#fafafa', '--sidebar-foreground': '#000000', '--sidebar-accent': '#f5f5f5', '--sidebar-accent-foreground': '#000000', '--sidebar-border': '#e5e5e5', '--gradient-noise-top': 'transparent', '--color-heading': '#000000', '--chat-border': '#e5e5e5', '--chat-background': '#ffffff', '--chat-accent': '#f5f5f5', '--chat-input-gradient': 'transparent', '--chat-input-background': '#f5f5f5', '--chat-overlay': 'rgba(255, 255, 255, 0.8)', '--wordmark-color': '#000000',
  },
  'boring-dark': {
    '--background': '#000000', '--foreground': '#ffffff', '--card': '#1a1a1a', '--card-foreground': '#ffffff', '--popover': '#000000', '--popover-foreground': '#ffffff', '--primary': '#ffffff', '--primary-foreground': '#000000', '--secondary': '#2a2a2a', '--secondary-foreground': '#ffffff', '--muted': '#2a2a2a', '--muted-foreground': '#aaaaaa', '--accent': '#1a1a1a', '--accent-foreground': '#ffffff', '--destructive': '#ef4444', '--destructive-foreground': '#ffffff', '--border': '#2a2a2a', '--input': '#2a2a2a', '--ring': '#606060', '--sidebar-background': '#0a0a0a', '--sidebar-foreground': '#ffffff', '--sidebar-accent': '#1a1a1a', '--sidebar-accent-foreground': '#ffffff', '--sidebar-border': '#2a2a2a', '--gradient-noise-top': 'transparent', '--color-heading': '#ffffff', '--chat-border': '#2a2a2a', '--chat-background': '#000000', '--chat-accent': '#1a1a1a', '--chat-input-gradient': 'transparent', '--chat-input-background': '#1a1a1a', '--chat-overlay': 'rgba(0, 0, 0, 0.8)', '--wordmark-color': '#ffffff',
  },
};

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [sidebarState, setSidebarState] = useState<SidebarState>('expanded');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  
  useEffect(() => {
    document.documentElement.className = theme.includes('dark') ? 'dark' : 'light';
    
    document.body.style.fontFamily = theme.includes('boring') 
      ? 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"' 
      : "'Inter', sans-serif";

    document.body.className = `selection:bg-primary antialiased selection:text-white [font-feature-settings:'ss05'_on] proportional-nums`;

    const styleId = 'dynamic-theme-styles';
    let style = document.getElementById(styleId) as HTMLStyleElement;
    if (!style) {
      style = document.createElement('style');
      style.id = styleId;
      document.head.appendChild(style);
    }
    
    const currentTheme = themes[theme];
    const cssVars = Object.entries(currentTheme)
      .map(([key, value]) => `${key}: ${value};`)
      .join('\n');
      
    style.innerHTML = `:root { ${cssVars} }`;
    
  }, [theme]);

  const handleSendMessage = useCallback(async (message: string) => {
    if (!message.trim()) return;

    setIsLoading(true);
    const userMessage: Message = { role: 'user', content: message };
    setMessages(prev => [...prev, userMessage, { role: 'model', content: '' }]);

    try {
      const stream = sendMessageStream(message, chatRef);
      for await (const chunk of stream) {
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage.role === 'model') {
            lastMessage.content += chunk;
          }
          return newMessages;
        });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        if (lastMessage.role === 'model') {
          lastMessage.content = 'Sorry, I encountered an error.';
        }
        return newMessages;
      });
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleNewChat = () => {
    setMessages([]);
    chatRef.current = null;
  }

  return (
    <div className="group/sidebar-wrapper min-h-screen flex w-full" style={{ '--sidebar-width': '16rem', '--sidebar-width-icon': '3rem' } as React.CSSProperties}>
       <div className="absolute inset-0 dark:bg-sidebar -z-10">
        {!theme.includes('boring') && (
          <>
            <div className="absolute inset-0 opacity-40" style={{ backgroundImage: theme.includes('dark') ? 'radial-gradient(closest-corner at 120px 36px, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0))' : 'radial-gradient(closest-corner at 120px 36px, rgba(255, 255, 255, 0.17), rgba(255, 255, 255, 0)), linear-gradient(rgb(254, 247, 255) 15%, rgb(244, 214, 250))' }}></div>
            <div className="absolute inset-0 bg-noise opacity-30"></div>
          </>
        )}
       </div>

      <Sidebar sidebarState={sidebarState} setSidebarState={setSidebarState} onNewChat={handleNewChat} />

      <Header sidebarState={sidebarState} setSidebarState={setSidebarState} theme={theme} setTheme={setTheme} />

      <main className="min-h-screen relative flex w-full flex-1 flex-col overflow-hidden transition-[width,height]">
        <ChatView
          messages={messages}
          isLoading={isLoading}
          onSendMessage={handleSendMessage}
        />
      </main>
    </div>
  );
};

export default App;