import React from 'react';

interface IconProps {
    isActive: boolean;
}

const IconWrapper: React.FC<{ children: React.ReactNode; isActive: boolean }> = ({ children, isActive }) => (
    <svg
        className="w-7 h-7"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={isActive ? "2" : "1.75"}
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        {children}
    </svg>
);

export const HomeIcon: React.FC<IconProps> = ({ isActive }) => (
    <IconWrapper isActive={isActive}>
        {isActive ? (
            <path d="M12 2L2 12h3v10h14V12h3L12 2z" fill="currentColor" />
        ) : (
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" />
        )}
    </IconWrapper>
);

export const ListIcon: React.FC<IconProps> = ({ isActive }) => (
    <IconWrapper isActive={isActive}>
        {isActive ? (
            <path d="M8 6h10a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2h2zm2-4v4" fill="currentColor" />
        ) : (
            <path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4m-2 2V2m0 4h4m-4 0V2" fill="none" />
        )}
    </IconWrapper>
);

export const TimerIcon: React.FC<IconProps> = ({ isActive }) => (
    <IconWrapper isActive={isActive}>
        {isActive ? (
            <>
                <circle cx="12" cy="12" r="10" fill="currentColor" />
                <path d="M12 6v6l4 2" strokeWidth="2.5" stroke="var(--bg-color)" />
                 <style>{`.dark { --bg-color: #000; } :not(.dark) { --bg-color: #F2F2F7; }`}</style>
            </>
        ) : (
            <>
                <circle cx="12" cy="12" r="10" fill="none" />
                <path d="M12 6v6l4 2" />
            </>
        )}
    </IconWrapper>
);

export const BookIcon: React.FC<IconProps> = ({ isActive }) => (
    <IconWrapper isActive={isActive}>
        {isActive ? (
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" fill="currentColor" />
        ) : (
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" fill="none" />
        )}
        {!isActive && <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" fill="none" />}
    </IconWrapper>
);

export const SettingsIcon: React.FC<IconProps> = ({ isActive }) => (
    <IconWrapper isActive={isActive}>
        <circle cx="12" cy="12" r="3" fill={isActive ? 'currentColor' : 'none'} />
        <path
            d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"
            fill={isActive ? 'currentColor' : 'none'}
        />
    </IconWrapper>
);