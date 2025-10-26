import React, { useState } from 'react';
import { Habit } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';

interface HabitsPanelProps {
    habits: Habit[];
    setHabits: React.Dispatch<React.SetStateAction<Habit[]>>;
    addHabit: (habit: Omit<Habit, 'id' | 'current' | 'history'>) => void;
}

const HabitItem: React.FC<{ habit: Habit; onUpdate: (id: number, newCurrent: number) => void; index: number; }> = ({ habit, onUpdate, index }) => {
    const progress = Math.min((habit.current / habit.goal) * 100, 100);
    const isCompleted = habit.current >= habit.goal;

    const handleIncrement = () => {
        onUpdate(habit.id, Math.min(habit.goal, habit.current + 1));
    };

    const handleDecrement = () => {
        onUpdate(habit.id, Math.max(0, habit.current - 1));
    };

    const colorVariants = {
        blue: { bg: 'bg-blue-500', ring: 'focus:ring-blue-400' },
        purple: { bg: 'bg-purple-500', ring: 'focus:ring-purple-400' },
        red: { bg: 'bg-red-500', ring: 'focus:ring-red-400' },
        sky: { bg: 'bg-sky-500', ring: 'focus:ring-sky-400' },
        green: { bg: 'bg-green-500', ring: 'focus:ring-green-400' },
        yellow: { bg: 'bg-yellow-500', ring: 'focus:ring-yellow-400' },
    };
    
    const color = colorVariants[habit.color as keyof typeof colorVariants] || colorVariants.blue;

    return (
        <Card 
            className="p-4 transition-all duration-300 animate-list-item-enter" 
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex items-center space-x-4">
                <div className="text-3xl p-2 bg-gray-100 dark:bg-zinc-800 rounded-lg">{habit.icon}</div>
                <div className="flex-1">
                    <p className="font-semibold text-black dark:text-white">{habit.name}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">{habit.current} / {habit.goal} {habit.unit}</p>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={handleDecrement}
                        className="w-9 h-9 rounded-full bg-gray-200 dark:bg-zinc-700 text-xl font-bold flex items-center justify-center transition active:scale-90 disabled:opacity-50"
                        disabled={habit.current <= 0} aria-label={`Decrease ${habit.name}`}
                    >
                        -
                    </button>
                    <button
                        onClick={handleIncrement}
                        className={`w-9 h-9 rounded-full text-white text-xl font-bold flex items-center justify-center transition active:scale-90 disabled:opacity-50 ${color.bg}`}
                        disabled={isCompleted} aria-label={`Increase ${habit.name}`}
                    >
                        +
                    </button>
                </div>
            </div>
            <div className="mt-4 bg-gray-200 dark:bg-zinc-700 rounded-full h-2.5">
                <div
                    className={`h-2.5 rounded-full transition-all duration-500 ease-out ${color.bg}`}
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </Card>
    );
};

const AddHabitModal: React.FC<{ isOpen: boolean; onClose: () => void; onAdd: (habit: Omit<Habit, 'id' | 'current' | 'history'>) => void; }> = ({ isOpen, onClose, onAdd }) => {
    const [name, setName] = useState('');
    const [goal, setGoal] = useState(1);
    const [unit, setUnit] = useState('times');
    const [icon, setIcon] = useState('😊');
    const [color, setColor] = useState('blue');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!name.trim()) return;
        onAdd({ name, goal, unit, icon, color });
        setName('');
        setGoal(1);
        setUnit('times');
        setIcon('😊');
        setColor('blue');
        onClose();
    }
    
    const colors = ['blue', 'purple', 'red', 'sky', 'green', 'yellow'];

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="New Habit">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-3 gap-4 items-center">
                    <label htmlFor="icon" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Icon</label>
                    <input id="icon" value={icon} onChange={e => setIcon(e.target.value)} maxLength={2} className="col-span-2 w-full bg-gray-200 dark:bg-zinc-700 rounded-lg p-2 text-center text-2xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="grid grid-cols-3 gap-4 items-center">
                    <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Name</label>
                    <input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Read a book" className="col-span-2 w-full bg-gray-200 dark:bg-zinc-700 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                </div>
                <div className="grid grid-cols-3 gap-4 items-center">
                    <label htmlFor="goal" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Goal</label>
                     <input id="goal" type="number" value={goal} onChange={e => setGoal(Math.max(1, parseInt(e.target.value, 10) || 1))} min="1" className="w-full bg-gray-200 dark:bg-zinc-700 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    <input value={unit} onChange={e => setUnit(e.target.value)} placeholder="unit (e.g. pages)" className="w-full bg-gray-200 dark:bg-zinc-700 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div className="grid grid-cols-3 gap-4 items-center">
                    <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Color</label>
                    <div className="col-span-2 flex flex-wrap gap-2">
                        {colors.map(c => (
                            <button type="button" key={c} onClick={() => setColor(c)} className={`w-8 h-8 rounded-full bg-${c}-500 transition-transform transform hover:scale-110 ${color === c ? 'ring-2 ring-offset-2 dark:ring-offset-zinc-800 ring-blue-500' : ''}`}></button>
                        ))}
                    </div>
                </div>
                <Button type="submit" className="w-full !mt-6">Add Habit</Button>
            </form>
        </Modal>
    );
};

const HabitsPanel: React.FC<HabitsPanelProps> = ({ habits, setHabits, addHabit }) => {
    const [isAddModalOpen, setAddModalOpen] = useState(false);

    const handleProgressUpdate = (id: number, newCurrent: number) => {
        const today = new Date().toISOString().split('T')[0];

        setHabits(prevHabits =>
            prevHabits.map(habit => {
                if (habit.id === id) {
                    const historyIndex = habit.history.findIndex(entry => entry.date === today);
                    let newHistory = [...habit.history];

                    if (historyIndex !== -1) {
                        // Update today's entry
                        newHistory[historyIndex] = { ...newHistory[historyIndex], completed: newCurrent };
                    } else {
                        // Create a new entry for today
                        newHistory.push({ date: today, completed: newCurrent });
                    }
                    return { ...habit, current: newCurrent, history: newHistory };
                }
                return habit;
            })
        );
    };

    const resetHabits = () => {
        if (habits.length > 0 && window.confirm("Are you sure you want to reset all habit progress for today?")) {
            const today = new Date().toISOString().split('T')[0];

            setHabits(prevHabits =>
                prevHabits.map(habit => {
                    const historyIndex = habit.history.findIndex(entry => entry.date === today);
                    let newHistory = [...habit.history];

                    if (historyIndex !== -1) {
                        // Reset today's history entry if it exists
                        newHistory[historyIndex] = { ...newHistory[historyIndex], completed: 0 };
                    }
                    
                    // Return the habit with current progress reset and the updated history
                    return { ...habit, current: 0, history: newHistory };
                })
            );
        }
    }

    return (
        <div className="p-4 space-y-4">
            <div className="flex justify-end items-center px-2">
                <Button onClick={() => setAddModalOpen(true)}>+</Button>
            </div>
            
            {habits.length > 0 ? (
                <div className="space-y-4">
                    {habits.map((habit, index) => (
                        <HabitItem key={habit.id} habit={habit} onUpdate={handleProgressUpdate} index={index} />
                    ))}
                    <div className="pt-4">
                         <Button onClick={resetHabits} variant="secondary" className="w-full">Reset All Progress</Button>
                    </div>
                </div>
            ) : (
                <div className="text-center py-16">
                    <p className="text-zinc-500 dark:text-zinc-400">No habits yet.</p>
                    <p className="text-zinc-500 dark:text-zinc-400 mb-4">Click "+" to get started!</p>
                </div>
            )}
            
            <AddHabitModal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} onAdd={addHabit} />
        </div>
    );
};

export default HabitsPanel;