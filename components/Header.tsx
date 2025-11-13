
import React, { useState } from 'react';
import { PanelLeftIcon, SearchIcon, PlusIcon, Settings2Icon, SunIcon, MonitorIcon, MoonIcon, BoringModeIcon } from './Icons';

type Theme = 'light' | 'dark' | 'boring-light' | 'boring-dark';
type SidebarState = 'expanded' | 'icon' | 'offcanvas';

interface HeaderProps {
    sidebarState: SidebarState;
    setSidebarState: React.Dispatch<React.SetStateAction<SidebarState>>;
    theme: Theme;
    setTheme: React.Dispatch<React.SetStateAction<Theme>>;
}

export const Header: React.FC<HeaderProps> = ({ setSidebarState, theme, setTheme }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const isBoring = theme.includes('boring');

    const toggleSidebar = () => {
        setSidebarState(prev => (prev === 'expanded' ? 'icon' : 'expanded'));
    };

    const handleThemeChange = (newTheme: 'light' | 'dark') => {
        setTheme(isBoring ? `boring-${newTheme}` : newTheme);
    };

    const toggleBoringMode = () => {
        const newBoringState = !isBoring;
        if (newBoringState) {
            setTheme(prev => prev.includes('dark') ? 'boring-dark' : 'boring-light');
        } else {
            setTheme(prev => prev.includes('dark') ? 'dark' : 'light');
        }
    };

    const isDark = theme.includes('dark');
    
    return (
        <>
            {/* Top Left Controls */}
            <div className="top-safe-offset-2 pointer-events-auto fixed left-2 z-50 flex flex-row gap-0.5 p-1">
                <div className="pointer-events-none absolute inset-0 right-auto -z-10 w-10 rounded-md bg-transparent backdrop-blur-xs transition-[background-color,width] delay-0 duration-250 max-sm:bg-sidebar/50 max-sm:w-27 max-sm:delay-125 max-sm:duration-125"></div>
                <button onClick={toggleSidebar} className="focus-visible:ring-ring inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 hover:bg-muted/40 hover:text-foreground disabled:hover:text-foreground/50 disabled:hover:bg-transparent size-9 text-muted-foreground z-10 h-8 w-8">
                    <PanelLeftIcon />
                    <span className="sr-only">Toggle Sidebar</span>
                </button>
                <button className="focus-visible:ring-ring inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 hover:bg-muted/40 hover:text-foreground disabled:hover:text-foreground/50 disabled:hover:bg-transparent text-muted-foreground size-8 translate-x-0 opacity-100 transition-[transform,opacity] delay-150 duration-250 sm:pointer-events-none sm:-translate-x-8.5 sm:opacity-0 sm:delay-0 sm:duration-150">
                    <SearchIcon />
                    <span className="sr-only">Search</span>
                </button>
                <a href="#" className="focus-visible:ring-ring inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 hover:bg-muted/40 hover:text-foreground disabled:hover:text-foreground/50 disabled:hover:bg-transparent text-muted-foreground size-8 translate-x-0 transition-[transform,opacity] delay-150 duration-150 sm:pointer-events-none sm:-translate-x-8.5 sm:opacity-0 sm:delay-0 sm:duration-150">
                    <PlusIcon />
                    <span className="sr-only">New Thread</span>
                </a>
            </div>

            {/* Top Right Settings Menu */}
            <div className="top-safe-offset-2 fixed z-20" style={{ right: '0.4rem' }}>
                <div className="text-muted-foreground flex flex-row items-center gap-0.5 rounded-md p-1 transition-all rounded-bl-xl">
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="group focus-visible:ring-ring inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium whitespace-nowrap transition-colors focus-visible:ring-1 focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 hover:bg-muted/40 hover:text-foreground disabled:hover:text-foreground/50 disabled:hover:bg-transparent sm:bg-gradient-noise-top relative z-10 size-8">
                        <Settings2Icon className="transition-transform duration-300 ease-in-out group-hover:rotate-90" />
                    </button>
                    {isMenuOpen && (
                        <div className="bg-popover text-popover-foreground absolute top-full right-0 mt-2 z-50 min-w-32 overflow-hidden rounded-md shadow-md p-1 mr-2 border border-border" onMouseLeave={() => setIsMenuOpen(false)}>
                            <div className="flex flex-row items-center gap-2 px-2 py-1.5 text-sm">
                                Theme
                                <div className="border-border bg-background/80 relative flex flex-row items-center gap-0.5 rounded-full border backdrop-blur-sm">
                                    <div onClick={() => handleThemeChange('light')} className="hover:bg-muted/40 cursor-pointer rounded-full px-2.5 py-1 transition"><SunIcon /></div>
                                    <div className="hover:bg-muted/40 cursor-pointer rounded-full px-2.5 py-1 transition"><MonitorIcon /></div>
                                    <div onClick={() => handleThemeChange('dark')} className="hover:bg-muted/40 cursor-pointer rounded-full px-2.5 py-1 transition"><MoonIcon /></div>
                                    <div className="border-primary-foreground/20 bg-primary/40 absolute inset-y-0 left-0 -z-10 w-9 transform-gpu rounded-full border backdrop-blur-md transition-transform duration-300" style={{transform: `translateX(${isDark ? 'calc(100% * 2 + 4px)' : '0px'})`}}></div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 px-2 py-1.5 text-sm">
                                <BoringModeIcon isBoring={isBoring} />
                                <span>Boring Mode</span>
                                <button onClick={toggleBoringMode} type="button" role="switch" aria-checked={isBoring} data-state={isBoring ? 'checked' : 'unchecked'} className="data-[state=checked]:bg-primary data-[state=unchecked]:bg-secondary peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-xs transition-colors">
                                    <span data-state={isBoring ? 'checked' : 'unchecked'} className="pointer-events-none block h-4 w-4 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0"></span>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};