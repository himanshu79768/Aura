import React, { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import { useTheme } from '../hooks/useTheme';
import { Sun, Moon } from '../components/icons/ThemeIcons';

interface SettingsPanelProps {
    clearAllData: () => void;
}

const SettingsGroup: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-black/10 dark:border-white/10">
        {children}
    </div>
);

const SettingsRow: React.FC<{ children: React.ReactNode, isFirst?: boolean, isLast?: boolean }> = ({ children, isFirst, isLast }) => (
    <div className={`flex items-center justify-between p-4 ${!isLast ? 'border-b border-black/10 dark:border-white/10' : ''}`}>
        {children}
    </div>
);

const SettingsPanel: React.FC<SettingsPanelProps> = ({ clearAllData }) => {
    const [isConfirmModalOpen, setConfirmModalOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    
    const handleClearData = () => {
        clearAllData();
        setConfirmModalOpen(false);
    };

    return (
        <div className="p-4 space-y-8">
            <div>
                <h3 className="text-zinc-500 dark:text-zinc-400 uppercase text-sm font-semibold px-4 pb-2">Appearance</h3>
                <SettingsGroup>
                    <SettingsRow isFirst isLast>
                        <label className="font-medium text-black dark:text-white">Theme</label>
                        <div className="flex items-center gap-2 rounded-lg bg-zinc-200 dark:bg-zinc-800 p-1">
                            <button onClick={() => theme !== 'light' && toggleTheme()} className={`p-1.5 rounded-md ${theme === 'light' ? 'bg-white dark:bg-zinc-700' : ''}`}>
                                <Sun className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />
                            </button>
                            <button onClick={() => theme !== 'dark' && toggleTheme()} className={`p-1.5 rounded-md ${theme === 'dark' ? 'bg-white dark:bg-zinc-700' : ''}`}>
                                <Moon className="w-5 h-5 text-zinc-800 dark:text-zinc-200" />
                            </button>
                        </div>
                    </SettingsRow>
                </SettingsGroup>
            </div>
            
            <div>
                 <h3 className="text-zinc-500 dark:text-zinc-400 uppercase text-sm font-semibold px-4 pb-2">Data Management</h3>
                <SettingsGroup>
                    <SettingsRow isFirst isLast>
                        <div className="flex-1">
                            <h4 className="font-medium text-black dark:text-white">Clear All Data</h4>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                                Permanently delete all habits, journal entries, and stats.
                            </p>
                        </div>
                        <Button variant="danger" onClick={() => setConfirmModalOpen(true)} className="ml-4">
                            Clear
                        </Button>
                    </SettingsRow>
                </SettingsGroup>
                 <p className="text-xs text-zinc-400 dark:text-zinc-500 px-4 pt-2">This action cannot be undone.</p>
            </div>

            <Modal isOpen={isConfirmModalOpen} onClose={() => setConfirmModalOpen(false)} title="Are you sure?">
                <div className="space-y-4">
                    <p className="text-zinc-600 dark:text-zinc-300">
                        You are about to permanently delete all of your data.
                    </p>
                    <div className="flex justify-end space-x-3 pt-2">
                        <Button variant="secondary" onClick={() => setConfirmModalOpen(false)}>Cancel</Button>
                        <Button variant="danger" onClick={handleClearData}>Delete Data</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default SettingsPanel;