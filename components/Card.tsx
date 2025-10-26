import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = '', onClick }) => {
    const interactiveClasses = onClick 
        ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98] hover:shadow-md' 
        : '';

    return (
        <div
            onClick={onClick}
            className={`bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-gray-200 dark:border-zinc-800 transition-all duration-300 ${interactiveClasses} ${className}`}
        >
            {children}
        </div>
    );
};

export default Card;