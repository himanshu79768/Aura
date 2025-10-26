import { Habit, JournalEntry, Panel } from './types';

// FIX: Removed `{ id: Panel.Stats, label: 'Stats' }` from the PANELS array because `Panel.Stats` does not exist in the `Panel` enum.
export const PANELS = [
    { id: Panel.Home, label: 'Home' },
    { id: Panel.Habits, label: 'Habits' },
    { id: Panel.Timer, label: 'Timer' },
    { id: Panel.Journal, label: 'Journal' },
    { id: Panel.Settings, label: 'Settings' },
];

export const defaultHabits: Habit[] = [];

export const defaultJournalEntries: JournalEntry[] = [];
