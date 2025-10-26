import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import { Panel, Habit, JournalEntry } from './types';
import BottomNavBar from './components/BottomNavBar';
import HomePanel from './panels/HomePanel';
import HabitsPanel from './panels/HabitsPanel';
import TimerPanel from './panels/TimerPanel';
import JournalPanel from './panels/JournalPanel';
import SettingsPanel from './panels/SettingsPanel';
import Modal from './components/Modal';
import Button from './components/Button';


const AppContent: React.FC = () => {
    const [activePanel, setActivePanel] = useState<Panel>(Panel.Home);
    const [userName, setUserName] = useState<string>(() => localStorage.getItem('aura-userName') || '');
    const [isWelcomeModalOpen, setIsWelcomeModalOpen] = useState<boolean>(false);
    const [nameInput, setNameInput] = useState('');

    const [habits, setHabits] = useState<Habit[]>(() => {
        try {
            const savedHabits = localStorage.getItem('aura-habits');
            const parsedHabits: Habit[] = savedHabits ? JSON.parse(savedHabits) : [];
            
            const today = new Date().toISOString().split('T')[0];

            // Sync 'current' with today's history on load
            return parsedHabits.map(habit => {
                const todayHistory = habit.history.find(h => h.date === today);
                return {
                    ...habit,
                    current: todayHistory ? todayHistory.completed : 0
                };
            });

        } catch (error) {
            console.error('Error reading habits from localStorage', error);
            return [];
        }
    });

    const [journalEntries, setJournalEntries] = useState<JournalEntry[]>(() => {
        try {
            const savedEntries = localStorage.getItem('aura-journal');
            return savedEntries ? JSON.parse(savedEntries) : [];
        } catch (error) {
            console.error('Error reading journal from localStorage', error);
            return [];
        }
    });

    const [studySessions, setStudySessions] = useState<number[]>(() => {
        try {
            const savedSessions = localStorage.getItem('aura-study-sessions');
            return savedSessions ? JSON.parse(savedSessions) : [];
        } catch (error) {
            console.error('Error reading study sessions from localStorage', error);
            return [];
        }
    });

    useEffect(() => {
        const hasUserName = localStorage.getItem('aura-userName');
        if (!hasUserName) {
            // Use a short timeout to allow the rest of the UI to render first,
            // which ensures the modal's entrance animation plays correctly.
            const timer = setTimeout(() => {
                setIsWelcomeModalOpen(true);
            }, 100); 
            return () => clearTimeout(timer);
        }
    }, []);

    useEffect(() => {
        if (userName) {
            localStorage.setItem('aura-userName', userName);
        }
    }, [userName]);

    useEffect(() => {
        localStorage.setItem('aura-habits', JSON.stringify(habits));
    }, [habits]);

    useEffect(() => {
        localStorage.setItem('aura-journal', JSON.stringify(journalEntries));
    }, [journalEntries]);

    useEffect(() => {
        localStorage.setItem('aura-study-sessions', JSON.stringify(studySessions));
    }, [studySessions]);
    
    const handleSaveName = () => {
        if (nameInput.trim()) {
            setUserName(nameInput.trim());
            setIsWelcomeModalOpen(false);
        }
    };
    
    const clearAllData = () => {
        setHabits([]);
        setJournalEntries([]);
        setStudySessions([]);
        localStorage.removeItem('aura-habits');
        localStorage.removeItem('aura-journal');
        localStorage.removeItem('aura-study-sessions');
        // Do not clear user name on data clear
        setActivePanel(Panel.Home);
    };

    const addJournalEntry = (content: string) => {
        const newEntry: JournalEntry = {
            id: Date.now(),
            content,
            date: new Date().toISOString(),
        };
        setJournalEntries(prev => [newEntry, ...prev]);
    };
    
    const addHabit = (habit: Omit<Habit, 'id' | 'current' | 'history'>) => {
        const newHabit: Habit = {
            id: Date.now(),
            ...habit,
            current: 0,
            history: [],
        };
        setHabits(prev => [...prev, newHabit]);
    };

    const addStudySession = (durationMinutes: number) => {
        setStudySessions(prev => {
            const newSessions = [...prev, durationMinutes];
            if (newSessions.length > 30) { // Keep track of last 30 sessions
                return newSessions.slice(newSessions.length - 30);
            }
            return newSessions;
        });
    };

    const renderPanel = useCallback(() => {
        switch (activePanel) {
            case Panel.Home:
                return <HomePanel userName={userName} habits={habits} journalEntries={journalEntries} setActivePanel={setActivePanel} studySessions={studySessions} />;
            case Panel.Habits:
                return <HabitsPanel habits={habits} setHabits={setHabits} addHabit={addHabit} />;
            case Panel.Timer:
                return <TimerPanel addStudySession={addStudySession} />;
            case Panel.Journal:
                return <JournalPanel entries={journalEntries} addEntry={addJournalEntry} />;
            case Panel.Settings:
                return <SettingsPanel clearAllData={clearAllData} />;
            default:
                return <HomePanel userName={userName} habits={habits} journalEntries={journalEntries} setActivePanel={setActivePanel} studySessions={studySessions}/>;
        }
    }, [activePanel, habits, journalEntries, studySessions, userName]);

    return (
        <div className={`h-screen w-screen overflow-hidden flex flex-col antialiased text-black dark:text-white bg-[#F2F2F7] dark:bg-black font-sans`}>
            <header className="fixed top-0 left-0 right-0 z-20 h-14 flex justify-center items-center bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border-b border-black/10 dark:border-white/10">
                <h1 className="text-lg font-semibold">{activePanel}</h1>
            </header>

            <main className="flex-1 overflow-y-auto pt-14 pb-24">
                {/* 
                  The `key={activePanel}` prop is crucial for the transition animation. 
                  When the active panel changes, React sees a new key and unmounts the 
                  old panel while mounting the new one. This remounting process 
                  re-triggers the 'animate-panel-enter' CSS animation defined in index.html, 
                  creating a smooth fade-and-slide effect.
                */}
                <div key={activePanel} className="animate-panel-enter">
                    {renderPanel()}
                </div>
            </main>

            <Modal
                isOpen={isWelcomeModalOpen}
                onClose={() => {}}
                title="Welcome to Aura"
                showCloseButton={false}
            >
                <div className="space-y-4">
                    <p className="text-zinc-600 dark:text-zinc-300">What should we call you?</p>
                    <div className="relative floating-label-input">
                        <input
                            type="text"
                            value={nameInput}
                            onChange={(e) => setNameInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSaveName()}
                            placeholder=" "
                            className="w-full bg-gray-200 dark:bg-zinc-700 border-2 border-transparent rounded-lg p-3 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
                            id="user-name-input"
                            autoFocus
                        />
                        <label htmlFor="user-name-input" className="absolute top-3 left-3 text-gray-500 dark:text-gray-400 pointer-events-none transition-all duration-200">Your Name</label>
                    </div>
                    <Button onClick={handleSaveName} className="w-full">Continue</Button>
                </div>
            </Modal>

            <BottomNavBar activePanel={activePanel} setActivePanel={setActivePanel} />
        </div>
    );
};

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
};

export default App;