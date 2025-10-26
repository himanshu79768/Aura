import React, { useState } from 'react';
import { JournalEntry } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { summarizeEntries } from '../services/geminiService';
import { useTheme } from '../hooks/useTheme';

interface JournalPanelProps {
    entries: JournalEntry[];
    addEntry: (content: string) => void;
}

const NewEntryModal: React.FC<{ isOpen: boolean; onClose: () => void; onAddEntry: (content: string) => void; }> = ({ isOpen, onClose, onAddEntry }) => {
    const [content, setContent] = useState('');

    const handleAdd = () => {
        if (content.trim()) {
            onAddEntry(content.trim());
            setContent('');
            onClose();
        }
    };
    
    return (
        <Modal isOpen={isOpen} onClose={onClose} title="New Journal Entry">
            <div className="space-y-4">
                <div className="relative floating-label-input">
                    <textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        placeholder=" "
                        className="w-full h-32 bg-gray-200 dark:bg-zinc-700 border-2 border-transparent rounded-lg p-3 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
                        id="journal-entry"
                    />
                    <label htmlFor="journal-entry" className="absolute top-3 left-3 text-gray-500 dark:text-gray-400 pointer-events-none transition-all duration-200">What's on your mind?</label>
                </div>
                <Button onClick={handleAdd} className="w-full">Add Entry</Button>
            </div>
        </Modal>
    );
};

const JournalPanel: React.FC<JournalPanelProps> = ({ entries, addEntry }) => {
    const [isNewEntryModalOpen, setNewEntryModalOpen] = useState(false);
    const [isSummaryModalOpen, setSummaryModalOpen] = useState(false);
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateSummary = async () => {
        setSummaryModalOpen(true);
        setIsLoading(true);
        setError(null);
        setSummary('');
        try {
            const today = new Date().toISOString().split('T')[0];
            const todaysEntries = entries.filter(e => e.date.startsWith(today));
            if (todaysEntries.length === 0) {
                setSummary("You haven't written any entries today. Write something to get a summary!");
                return;
            }
            const generatedSummary = await summarizeEntries(todaysEntries);
            setSummary(generatedSummary);
        } catch (e: any) {
            setError(e.message || 'Failed to generate summary. Please try again.');
            console.error(e);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-4 space-y-6">
            <div className="flex justify-end items-center">
                 <Button onClick={handleGenerateSummary} variant="ghost">AI Summary</Button>
            </div>

            <Card className="p-4">
                <Button onClick={() => setNewEntryModalOpen(true)} className="w-full">Write a New Entry</Button>
            </Card>

            {entries.length === 0 ? (
                <div className="text-center py-16">
                     <p className="text-gray-500 dark:text-gray-400">Your journal is empty.</p>
                     <p className="text-gray-500 dark:text-gray-400 mb-4">Write your first entry to get started.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {entries.map((entry, index) => (
                        <Card 
                            key={entry.id} 
                            className="p-4 animate-list-item-enter"
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            <p className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{entry.content}</p>
                            <p className="text-xs text-right mt-2 text-gray-400 dark:text-gray-500">
                                {new Date(entry.date).toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute:'2-digit' })}
                            </p>
                        </Card>
                    ))}
                </div>
            )}


            <NewEntryModal isOpen={isNewEntryModalOpen} onClose={() => setNewEntryModalOpen(false)} onAddEntry={addEntry} />

            <Modal isOpen={isSummaryModalOpen} onClose={() => setSummaryModalOpen(false)} title="Today's AI Summary">
                {isLoading && <div className="flex justify-center items-center h-24"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div></div>}
                {error && <p className="text-red-500">{error}</p>}
                {summary && !isLoading && <p className="text-gray-600 dark:text-gray-300 whitespace-pre-wrap">{summary}</p>}
            </Modal>
        </div>
    );
};

export default JournalPanel;