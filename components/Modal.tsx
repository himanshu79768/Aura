import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';

interface ModalProps {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
    title: string;
    showCloseButton?: boolean;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children, title, showCloseButton = true }) => {
    // This state controls whether the modal is in the DOM.
    // It stays true during the outro animation to prevent it from disappearing abruptly.
    const [isRendered, setIsRendered] = useState(false);

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && showCloseButton) {
                onClose();
            }
        };

        if (isOpen) {
            setIsRendered(true);
            document.body.style.overflow = 'hidden';
            document.addEventListener('keydown', handleEscape);
        } else {
            // When closing, wait for the animation to finish before removing from the DOM
            const timer = setTimeout(() => {
                setIsRendered(false);
                document.body.style.overflow = 'auto';
            }, 300); // Must match CSS animation duration

            return () => clearTimeout(timer);
        }

        return () => {
            document.body.style.overflow = 'auto';
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose, showCloseButton]);
    
    if (!isRendered) {
        return null;
    }

    return ReactDOM.createPortal(
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
        >
            {/* Backdrop */}
            <div
                className={`absolute inset-0 bg-black/40 backdrop-blur-sm ${isOpen ? 'animate-fade-in-fast' : 'animate-fade-out'}`}
                onClick={showCloseButton ? onClose : () => {}}
            ></div>

            {/* Modal Content */}
            <div className={`relative w-full max-w-sm bg-zinc-200/90 dark:bg-zinc-800/90 backdrop-blur-2xl rounded-2xl shadow-2xl p-6 transform ${isOpen ? 'animate-soft-scale-in' : 'animate-soft-scale-out'}`}>
                <div className="flex justify-between items-center mb-4">
                    <h2 id="modal-title" className="text-xl font-bold text-black dark:text-white">
                        {title}
                    </h2>
                    {showCloseButton && (
                         <button
                            onClick={onClose}
                            className="p-1 rounded-full text-gray-500 dark:text-gray-400 bg-black/10 dark:bg-white/10 hover:bg-black/20 dark:hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            aria-label="Close modal"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    )}
                </div>
                <div>{children}</div>
            </div>
        </div>,
        document.body
    );
};

export default Modal;