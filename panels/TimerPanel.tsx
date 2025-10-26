import React, { useState, useEffect, useRef, useCallback } from 'react';
import Button from '../components/Button';
import Modal from '../components/Modal';

interface TimerPanelProps {
    addStudySession: (durationMinutes: number) => void;
}

const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
};

const CheckCircleIcon: React.FC = () => (
    <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
    </svg>
);


const TimerDisplay: React.FC<{ seconds: number }> = ({ seconds }) => {
    const timeStr = formatTime(seconds);
    const prevTimeStrRef = useRef(timeStr);

    useEffect(() => {
        prevTimeStrRef.current = timeStr;
    }, [timeStr]);

    return (
        <div className="flex text-8xl font-mono font-extrabold tracking-tighter text-gray-900 dark:text-white">
            {timeStr.split('').map((char, index) => (
                char === ':' ?
                <span key={index} className="px-2">:</span> :
                <div key={index} className="relative w-[60px] h-[100px] perspective-300">
                    <div
                        className={`absolute w-full h-full transition-transform duration-500 preserve-3d ${prevTimeStrRef.current[index] !== char ? 'rotate-x-180' : 'rotate-x-0'}`}
                    >
                        <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-gray-200 dark:bg-zinc-800 rounded-lg">{prevTimeStrRef.current[index]}</div>
                        <div className="absolute w-full h-full backface-hidden rotate-x-180 flex items-center justify-center bg-gray-200 dark:bg-zinc-800 rounded-lg">{char}</div>
                    </div>
                </div>
            ))}
        </div>
    );
};


const FocusModeOverlay: React.FC<{ onExit: () => void }> = ({ onExit }) => {
    const [code, setCode] = useState('');
    const correctCode = 'BREAK';

    const handleKeyClick = (key: string) => {
        if (key === 'del') {
            setCode(prev => prev.slice(0, -1));
        } else if (code.length < correctCode.length) {
            setCode(prev => prev + key);
        }
    };

    useEffect(() => {
        if (code === correctCode) {
            onExit();
        }
    }, [code, onExit]);

    return (
        <div className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center text-white p-4 animate-fade-in">
            <h2 className="text-3xl font-bold mb-4">Focus Mode</h2>
            <p className="text-lg text-gray-300 mb-8">Stay focused. You can do this.</p>
            <div className="mb-8">
                <p className="text-sm text-gray-400 mb-2">Enter emergency code to exit:</p>
                <div className="flex items-center justify-center space-x-2 h-16">
                    {correctCode.split('').map((_, index) => (
                        <div key={index} className="w-12 h-14 bg-zinc-800 rounded-lg flex items-center justify-center text-2xl font-bold">
                            {code[index] || ''}
                        </div>
                    ))}
                </div>
                 {code.length > 0 && code !== correctCode.substring(0, code.length) && 
                    <p className="text-red-500 text-sm mt-2">Incorrect code</p>
                }
            </div>
            <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
                {'QWERTYUIOPASDFGHJKLZXCVBNM'.split('').map(key => (
                     <button key={key} onClick={() => handleKeyClick(key)} className="p-4 bg-zinc-700 rounded-lg text-xl font-semibold active:bg-zinc-600">{key}</button>
                ))}
                 <button onClick={() => handleKeyClick('del')} className="p-4 bg-red-800 rounded-lg text-xl font-semibold col-span-3 active:bg-red-700">DELETE</button>
            </div>
        </div>
    );
};


const TimerPanel: React.FC<TimerPanelProps> = ({ addStudySession }) => {
    const initialDuration = 25 * 60;
    const [duration, setDuration] = useState(initialDuration);
    const [timeRemaining, setTimeRemaining] = useState(duration);
    const [isActive, setIsActive] = useState(false);
    const [isFocusMode, setIsFocusMode] = useState(false);
    const [isCustomModalOpen, setCustomModalOpen] = useState(false);
    const [customMinutes, setCustomMinutes] = useState('45');
    const [isCompletionModalOpen, setCompletionModalOpen] = useState(false);
    
    const initialDurationRef = useRef(duration);
    const timerRef = useRef<number | null>(null);

    const stopTimer = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        setIsActive(false);
    }, []);

    useEffect(() => {
        // This effect manages the restrictive "lock-in" state of focus mode.
        const handleBeforeUnload = (event: BeforeUnloadEvent) => {
            event.preventDefault();
            event.returnValue = 'Are you sure you want to leave your focus session? Progress will be lost.';
            return event.returnValue;
        };

        const preventBackNavigation = () => {
            history.pushState(null, '', location.href);
        };

        const enterFullscreen = async () => {
            try {
                if (document.documentElement.requestFullscreen) {
                    await document.documentElement.requestFullscreen();
                }
            } catch (err) {
                console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            }
        };

        const exitFullscreen = async () => {
             if (document.fullscreenElement) {
                try {
                    await document.exitFullscreen();
                } catch (err) {
                     console.error(`Error attempting to disable full-screen mode: ${err.message} (${err.name})`);
                }
            }
        };


        if (isFocusMode) {
            enterFullscreen();
            history.pushState(null, '', location.href);
            window.addEventListener('popstate', preventBackNavigation);
            window.addEventListener('beforeunload', handleBeforeUnload);

            return () => {
                exitFullscreen();
                window.removeEventListener('popstate', preventBackNavigation);
                window.removeEventListener('beforeunload', handleBeforeUnload);
                if (history.state) {
                    history.go(-1);
                }
            };
        }
    }, [isFocusMode]);

    useEffect(() => {
        if (!isActive) {
            return;
        }

        timerRef.current = window.setInterval(() => {
            setTimeRemaining(prevTime => {
                if (prevTime <= 1) {
                    stopTimer();
                    const studiedMinutes = Math.floor(initialDurationRef.current / 60);
                    addStudySession(studiedMinutes);
                    setCompletionModalOpen(true);
                    setIsFocusMode(false); // Automatically exit focus mode on completion
                    return duration;
                }
                return prevTime - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
                timerRef.current = null;
            }
        };
    }, [isActive, addStudySession, stopTimer, duration]);

    const handleStartPause = () => {
        setIsActive(!isActive);
    };


    const handleReset = () => {
        stopTimer();
        setTimeRemaining(duration);
    };

    const handleSetDuration = (minutes: number) => {
        if (isActive) return;
        const newDuration = minutes * 60;
        setDuration(newDuration);
        setTimeRemaining(newDuration);
        initialDurationRef.current = newDuration;
    };
    
    const handleSetCustomTime = () => {
        const minutes = parseInt(customMinutes, 10);
        if (!isNaN(minutes) && minutes > 0) {
            handleSetDuration(minutes);
            setCustomModalOpen(false);
        } else {
            alert("Please enter a valid number of minutes.");
        }
    };
    
    const durationOptions = [15, 25, 50];

    return (
        <div className="p-4 flex flex-col items-center justify-center h-full">
            {isFocusMode && <FocusModeOverlay onExit={() => setIsFocusMode(false)} />}

            <div className="mb-8 flex space-x-2">
                {durationOptions.map(min => (
                     <Button key={min} variant={duration === min*60 ? 'primary' : 'secondary'} onClick={() => handleSetDuration(min)}>{min} min</Button>
                ))}
                <Button variant='secondary' onClick={() => setCustomModalOpen(true)}>Custom</Button>
            </div>

            <div className="mb-8">
                <TimerDisplay seconds={timeRemaining} />
            </div>

            <div className="flex flex-col space-y-4 w-full max-w-xs">
                <Button onClick={handleStartPause} className="py-4 text-xl">
                    {isActive ? 'Pause' : 'Start'}
                </Button>
                <div className="grid grid-cols-2 gap-4">
                     <Button variant="secondary" onClick={handleReset} disabled={timeRemaining === duration && !isActive}>Reset</Button>
                     <Button variant="secondary" onClick={() => setIsFocusMode(true)}>Focus Mode</Button>
                </div>
            </div>
            
            <Modal isOpen={isCustomModalOpen} onClose={() => setCustomModalOpen(false)} title="Set Custom Time">
                <div className="space-y-4">
                    <div className="relative floating-label-input">
                        <input
                            type="number"
                            value={customMinutes}
                            onChange={(e) => setCustomMinutes(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSetCustomTime()}
                            placeholder=" "
                            className="w-full bg-gray-200 dark:bg-zinc-700 border-2 border-transparent rounded-lg p-3 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
                            id="custom-minutes-input"
                            autoFocus
                            min="1"
                        />
                        <label htmlFor="custom-minutes-input" className="absolute top-3 left-3 text-gray-500 dark:text-gray-400 pointer-events-none transition-all duration-200">Minutes</label>
                    </div>
                    <Button onClick={handleSetCustomTime} className="w-full">Set Timer</Button>
                </div>
            </Modal>

             <Modal isOpen={isCompletionModalOpen} onClose={() => setCompletionModalOpen(false)} title="Session Complete!">
                <div className="flex flex-col items-center text-center space-y-4">
                    <CheckCircleIcon />
                    <p className="text-zinc-600 dark:text-zinc-300">
                        Great work! You've completed a focus session of {Math.floor(initialDurationRef.current / 60)} minutes.
                    </p>
                    <div className="pt-2 w-full">
                         <Button variant="primary" onClick={() => setCompletionModalOpen(false)} className="w-full">Done</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default TimerPanel;