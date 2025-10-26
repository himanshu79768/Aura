import React from 'react';
import { Panel } from '../types';
import { HomeIcon, ListIcon, TimerIcon, BookIcon, SettingsIcon } from './icons/NavIcons';

interface BottomNavBarProps {
    activePanel: Panel;
    setActivePanel: (panel: Panel) => void;
}

const iconMap: { [key in Panel]?: (isActive: boolean) => React.ReactNode } = {
    [Panel.Home]: (isActive) => <HomeIcon isActive={isActive} />,
    [Panel.Habits]: (isActive) => <ListIcon isActive={isActive} />,
    [Panel.Timer]: (isActive) => <TimerIcon isActive={isActive} />,
    [Panel.Journal]: (isActive) => <BookIcon isActive={isActive} />,
    [Panel.Settings]: (isActive) => <SettingsIcon isActive={isActive} />,
};

const BottomNavBar: React.FC<BottomNavBarProps> = ({ activePanel, setActivePanel }) => {
    const navItems = [Panel.Home, Panel.Habits, Panel.Timer, Panel.Journal, Panel.Settings];

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-24 bg-zinc-100/80 dark:bg-zinc-900/80 backdrop-blur-xl border-t border-black/10 dark:border-white/10 z-50">
            <div className="max-w-md mx-auto h-full flex justify-around items-start pt-3 px-2">
                {navItems.map((panel) => {
                    const iconRenderer = iconMap[panel];
                    if (!iconRenderer) return null;
                    return (
                        <button
                            key={panel}
                            onClick={() => setActivePanel(panel)}
                            className={`flex flex-col items-center justify-center w-16 h-16 rounded-xl transition-colors duration-200 ease-in-out focus:outline-none ${
                                activePanel === panel
                                    ? 'text-blue-500 dark:text-blue-400'
                                    : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'
                            }`}
                            aria-label={`Go to ${panel}`}
                        >
                            {iconRenderer(activePanel === panel)}
                        </button>
                    )
                })}
            </div>
        </nav>
    );
};

export default BottomNavBar;