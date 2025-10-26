export enum Panel {
    Home = 'Home',
    Habits = 'Habits',
    Timer = 'Timer',
    Journal = 'Journal',
    Settings = 'Settings',
}

export type Theme = 'light' | 'dark';

export interface Habit {
    id: number;
    name: string;
    goal: number; // e.g., 1 time a day, 5 glasses of water
    current: number;
    unit: string; // "time", "glasses", "pages"
    icon: string; // emoji or icon name
    color: string; // Tailwind color class e.g., 'blue-500'
    history: { date: string; completed: number }[];
}

export interface JournalEntry {
    id: number;
    date: string;
    content: string;
}