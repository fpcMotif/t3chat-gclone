
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatView } from './components/ChatView';
import { Header } from './components/Header';
import { Message } from './types';
import { sendMessageStream } from './services/geminiService';
import { Chat } from '@google/genai';

type Theme = 'light' | 'dark' | 'boring-light' | 'boring-dark';
type SidebarState = 'expanded' | 'icon' | 'offcanvas';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('light');
  const [sidebarState, setSidebarState] = useState<SidebarState>('expanded');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const chatRef = useRef<Chat | null>(null);
  
  useEffect(() => {
    document.documentElement.className = theme.includes('dark') ? 'dark' : 'light';
    document.body.className = `selection:bg-primary antialiased selection:text-white font-sans [font-feature-settings:'ss05'_on] proportional-nums ${
      theme.includes('boring') ? (theme.includes('dark') ? 'boring-dark' : 'boring-light') : ''
    }`;

    // Dynamic theme colors from t3.chat
    const style = document.createElement('style');
    style.innerHTML = `
      :root {
        --background: ${theme.includes('dark') ? '#21141e' : '#f2e1f4'};
        --foreground: ${theme.includes('dark') ? '#f9f8fb' : '#501854'};
        --card: ${theme.includes('dark') ? '#0b080b' : '#faf3fb'};
        --card-foreground: ${theme.includes('dark') ? '#f4f4f5' : '#454554'};
        --popover: ${theme.includes('dark') ? '#100a0e' : '#fff'};
        --popover-foreground: ${theme.includes('dark') ? '#f8f1f5' : '#501854'};
        --primary: ${theme.includes('dark') ? '#a3004c' : '#e33f86'};
        --primary-foreground: ${theme.includes('dark') ? '#fbd0e8' : '#fff'};
        --secondary: ${theme.includes('dark') ? '#362d3d' : '#f1c4e6'};
        --secondary-foreground: ${theme.includes('dark') ? '#d4c7e1' : '#77347c'};
        --muted: ${theme.includes('dark') ? '#423a45' : '#eaa7cb'};
        --muted-foreground: ${theme.includes('dark') ? '#e7d0dd' : '#ac1668'};
        --accent: ${theme.includes('dark') ? '#463753' : '#f1c4e6'};
        --accent-foreground: ${theme.includes('dark') ? '#f8f1f5' : '#454554'};
        --destructive: ${theme.includes('dark') ? '#9d174d' : '#f7086c'};
        --destructive-foreground: ${theme.includes('dark') ? '#fff' : '#fff'};
        --border: ${theme.includes('dark') ? '#27242c' : '#eee1ed'};
        --input: ${theme.includes('dark') ? '#302029' : '#e7c1dc'};
        --ring: #db2777;
        --sidebar-background: ${theme.includes('dark') ? '#131314' : '#ead0ef'};
        --sidebar-foreground: ${theme.includes('dark') ? '#f4f4f5' : '#454554'};
        --sidebar-accent: ${theme.includes('dark') ? '#261922' : '#f8f8f7'};
        --sidebar-accent-foreground: ${theme.includes('dark') ? '#f4f4f5' : '#454554'};
        --sidebar-border: ${theme.includes('dark') ? '#000' : '#eceae9'};
        --gradient-noise-top: ${theme.includes('dark') ? '#1a1419' : '#f3e6f5'};
        --color-heading: ${theme.includes('dark') ? '#c46095' : '#560f2b'};
        --chat-border: ${theme.includes('dark') ? '#322028' : '#efbdeb'};
        --chat-background: ${theme.includes('dark') ? '#1f1a24' : '#fdf7fd'};
        --chat-accent: ${theme.includes('dark') ? 'rgba(26,21,30,.86)' : '#f5ecf9'};
        --chat-input-gradient: ${theme.includes('dark') ? '#432d48' : '#fbccff'};
        --chat-input-background: ${theme.includes('dark') ? 'hsla(270,10%,20%,.4)' : 'hsla(270,0%,100%,.1)'};
        --chat-overlay: ${theme.includes('dark') ? 'hsla(270,12%,16%,.71)' : 'hsla(309,63%,92%,.72)'};
        --wordmark-color: ${theme.includes('dark') ? '#e3bad1' : '#ca0277'};
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    }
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
          <div className="absolute inset-0 opacity-40" style={{ backgroundImage: theme.includes('dark') ? 'radial-gradient(closest-corner at 120px 36px, rgba(255, 255, 255, 0.07), rgba(255, 255, 255, 0))' : 'radial-gradient(closest-corner at 120px 36px, rgba(255, 255, 255, 0.17), rgba(255, 255, 255, 0)), linear-gradient(rgb(254, 247, 255) 15%, rgb(244, 214, 250))' }}></div>
          <div className="absolute inset-0 bg-noise opacity-30"></div>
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

