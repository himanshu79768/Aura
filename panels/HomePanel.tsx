import React, { useMemo } from 'react';
import { Habit, JournalEntry, Panel } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';
import { TimerIcon, BookIcon, ListIcon } from '../components/icons/NavIcons';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { useTheme } from '../hooks/useTheme';


interface HomePanelProps {
    userName: string;
    habits: Habit[];
    journalEntries: JournalEntry[];
    setActivePanel: (panel: Panel) => void;
    studySessions: number[];
}

const HomePanel: React.FC<HomePanelProps> = ({ userName, habits, journalEntries, setActivePanel, studySessions }) => {
    const { theme } = useTheme();
    const completedHabits = habits.filter(h => h.current >= h.goal).length;
    const greeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 18) return 'Good Afternoon';
        return 'Good Evening';
    };

    const latestEntry = journalEntries.length > 0 ? journalEntries[0] : null;

    const chartColors = useMemo(() => ({
        grid: theme === 'dark' ? '#3f3f46' : '#e5e7eb',
        text: theme === 'dark' ? '#a1a1aa' : '#52525b',
        line: '#3b82f6',
        bar: '#3b82f6',
    }), [theme]);

    const studyData = useMemo(() => {
        const last7DaysData = studySessions.slice(-7);
        
        const today = new Date();
        return Array.from({ length: 7 }).map((_, i) => {
            const date = new Date(today);
            date.setDate(today.getDate() - (6 - i));
            const minutes = last7DaysData[last7DaysData.length - 7 + i] || 0;
            return {
                name: date.toLocaleDateString('en-US', { weekday: 'short' }),
                minutes: minutes,
            };
        });
    }, [studySessions]);
    
    const habitChartData = useMemo(() => {
        const data = [];
        const today = new Date();
        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(today.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            
            let completedCount = 0;
            habits.forEach(habit => {
                const historyEntry = habit.history.find(h => h.date === dateString);
                if (historyEntry && historyEntry.completed >= habit.goal) {
                    completedCount++;
                }
            });

            data.push({
                name: date.toLocaleDateString('en-US', { weekday: 'short' }),
                completed: completedCount
            });
        }
        return data;
    }, [habits]);

    const totalStudyTime = studySessions.reduce((acc, curr) => acc + curr, 0);

    return (
        <div className="p-4 space-y-6">
            <div className="px-2">
                <h2 className="text-3xl font-bold text-black dark:text-white">{greeting()}{userName ? `, ${userName}` : ''}!</h2>
                <p className="text-zinc-500 dark:text-zinc-400 mt-1">Ready to make today count?</p>
            </div>

            {habits.length > 0 ? (
                 <Card className="p-5 animate-list-item-enter">
                    <h3 className="font-semibold text-lg text-black dark:text-white mb-3">Today's Progress</h3>
                    <div className="flex items-center space-x-4">
                        <div className="relative w-20 h-20">
                            <svg className="w-full h-full" viewBox="0 0 36 36">
                                <path className="text-gray-200 dark:text-zinc-700" strokeWidth="3" fill="none" stroke="currentColor" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                                <path className="text-blue-500 transition-[stroke-dasharray] duration-1000 ease-out"
                                    strokeWidth="3"
                                    strokeDasharray={`${(completedHabits / (habits.length || 1)) * 100}, 100`}
                                    strokeLinecap="round"
                                    fill="none"
                                    stroke="currentColor"
                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-black dark:text-white">
                               {`${completedHabits}/${habits.length}`}
                            </div>
                        </div>
                        <div>
                            <p className="font-semibold text-black dark:text-white">You've completed {completedHabits} habits!</p>
                            <p className="text-sm text-zinc-500 dark:text-zinc-400">{habits.length - completedHabits > 0 ? `Keep going, you've got this.` : `Amazing work today!`}</p>
                        </div>
                    </div>
                </Card>
            ) : (
                <Card className="p-5 text-center animate-list-item-enter">
                    <h3 className="font-semibold text-lg text-black dark:text-white mb-2">Welcome to Aura!</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Start by creating a habit or beginning a focus session.</p>
                    <Button onClick={() => setActivePanel(Panel.Habits)} className="w-full">
                        <div className="w-7 h-7">
                            <ListIcon isActive={false}/>
                        </div>
                        <span className="ml-2">Create Your First Habit</span>
                    </Button>
                </Card>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card className="p-5 flex flex-col justify-between animate-list-item-enter" style={{ animationDelay: '100ms' }}>
                    <div>
                        <h3 className="font-semibold text-lg text-black dark:text-white mb-2">Focus Session</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Start a timer to get into the zone.</p>
                    </div>
                    <Button onClick={() => setActivePanel(Panel.Timer)} className="w-full mt-2">
                        <div className="w-7 h-7">
                             <TimerIcon isActive={false}/>
                        </div>
                        <span className="ml-2">Start Timer</span>
                    </Button>
                </Card>

                <Card className="p-5 flex flex-col justify-between animate-list-item-enter" style={{ animationDelay: '150ms' }}>
                     <div>
                        <h3 className="font-semibold text-lg text-black dark:text-white mb-2">Daily Journal</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">Reflect on your day and clear your mind.</p>
                    </div>
                    <Button onClick={() => setActivePanel(Panel.Journal)} variant="secondary" className="w-full mt-2">
                        <div className="w-7 h-7">
                            <BookIcon isActive={false}/>
                        </div>
                         <span className="ml-2">Write Entry</span>
                    </Button>
                </Card>
            </div>
            
            {latestEntry && (
                <Card className="animate-list-item-enter" style={{ animationDelay: '200ms' }}>
                    <div className="p-5">
                        <h3 className="font-semibold text-lg text-black dark:text-white mb-3">Latest Journal Entry</h3>
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 line-clamp-3 italic">"{latestEntry.content}"</p>
                        <p className="text-xs text-right mt-2 text-zinc-400 dark:text-zinc-500">{new Date(latestEntry.date).toLocaleDateString()}</p>
                    </div>
                </Card>
            )}

            {/* Integrated Stats Section */}
            <div className="space-y-6 pt-4 animate-list-item-enter" style={{ animationDelay: '250ms' }}>
                 <div className="px-2">
                    <h3 className="text-2xl font-bold text-black dark:text-white">Your Activity</h3>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <Card className="p-4 text-center">
                        <p className="text-3xl font-bold text-blue-500 dark:text-blue-400">{completedHabits}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Habits Today</p>
                    </Card>
                     <Card className="p-4 text-center">
                        <p className="text-3xl font-bold text-blue-500 dark:text-blue-400">{totalStudyTime} <span className="text-lg">min</span></p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Total Focus</p>
                    </Card>
                </div>

                <Card className="p-4">
                    <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-4">Habit Completion (Last 7 Days)</h3>
                    {habits.length > 0 ? (
                        <ResponsiveContainer width="100%" height={250}>
                            <BarChart data={habitChartData}>
                                 <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                                <XAxis dataKey="name" stroke={chartColors.text} />
                                <YAxis stroke={chartColors.text} allowDecimals={false} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: theme === 'dark' ? '#18181b' : '#FFFFFF',
                                        border: `1px solid ${chartColors.grid}`
                                    }}
                                     labelStyle={{ color: chartColors.text }}
                                />
                                <Bar dataKey="completed" name="Habits Completed" fill={chartColors.bar} radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    ) : (
                         <div className="h-[250px] flex items-center justify-center text-gray-500 dark:text-gray-400">
                            Create habits to see your completion stats here.
                        </div>
                    )}
                </Card>
                
                <Card className="p-4">
                    <h3 className="font-semibold text-lg text-gray-800 dark:text-gray-200 mb-4">Focus Time (Last 7 Sessions)</h3>
                    {studySessions.length > 0 ? (
                        <ResponsiveContainer width="100%" height={250}>
                            <LineChart data={studyData}>
                                 <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} />
                                <XAxis dataKey="name" stroke={chartColors.text} />
                                <YAxis stroke={chartColors.text} unit="m" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: theme === 'dark' ? '#18181b' : '#FFFFFF',
                                        border: `1px solid ${chartColors.grid}`
                                    }}
                                     labelStyle={{ color: chartColors.text }}
                                />
                                <Line type="monotone" dataKey="minutes" stroke={chartColors.line} strokeWidth={2} name="Focus Minutes" />
                            </LineChart>
                        </ResponsiveContainer>
                    ) : (
                        <div className="h-[250px] flex items-center justify-center text-gray-500 dark:text-gray-400">
                            Complete a focus session to see your stats here.
                        </div>
                    )}
                </Card>
            </div>
        </div>
    );
};

export default HomePanel;