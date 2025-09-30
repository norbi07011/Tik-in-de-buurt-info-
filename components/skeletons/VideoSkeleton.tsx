import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { SpeakerWaveIcon, ChevronDownIcon } from '../icons/Icons';
import { LANGUAGES } from '../../constants';
import type { Language } from '../../types';

interface InfoCardWithAudioProps {
    title: string;
    description: string;
    audioId: string;
    icon?: React.ReactNode;
}

interface AudioControlProps {
    audioId: string;
    onToggleDropdown?: (isOpen: boolean) => void;
}

export const AudioControl: React.FC<AudioControlProps> = ({ audioId, onToggleDropdown }) => {
    const { t, i18n } = useTranslation();
    const [isLangOpen, setLangOpen] = useState(false);
    const [selectedLang, setSelectedLang] = useState(LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0]);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const toggleDropdown = (state?: boolean) => {
        const newIsOpen = state !== undefined ? state : !isLangOpen;
        if (newIsOpen !== isLangOpen) {
            setLangOpen(newIsOpen);
            onToggleDropdown?.(newIsOpen);
        }
    };
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                toggleDropdown(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const playAudio = () => {
        const audioElId = `${audioId}_${selectedLang.code}`;
        const audio = document.getElementById(audioElId) as HTMLAudioElement;
        
        if (audio && audio.src) {
            audio.play().catch(error => console.error("Audio playback failed:", error));
        } else {
            // Fallback to base audio id if language-specific one is not found or has no source
            const baseAudio = document.getElementById(audioId) as HTMLAudioElement;
            if (baseAudio && baseAudio.src) {
                baseAudio.play().catch(error => console.error("Audio playback failed:", error));
            } else {
                 console.warn(`Audio element with id "${audioElId}" or "${audioId}" not found or has no src.`);
            }
        }
    };

    return (
        <div className="flex items-center gap-1">
             <button
                onClick={playAudio}
                className="flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors p-2 rounded-md"
                aria-label={`${t('listen')}`}
            >
                <SpeakerWaveIcon className="w-5 h-5" />
            </button>
            <div className="relative" ref={dropdownRef}>
                <button
                    onClick={() => toggleDropdown()}
                    className="flex items-center gap-1 text-sm text-[var(--text-secondary)] hover:text-[var(--primary)] transition-colors p-2 rounded-md"
                >
                    <selectedLang.flag className="w-5 h-5 rounded-sm" />
                    <ChevronDownIcon className={`w-4 h-4 transition-transform ${isLangOpen ? 'rotate-180' : ''}`} />
                </button>
                {isLangOpen && (
                    <div className="absolute right-0 mt-2 w-40 bg-[var(--background-alt)] border border-[var(--border-color)] rounded-lg shadow-lg z-20">
                        {LANGUAGES.map(lang => (
                             <button
                                key={lang.code}
                                onClick={() => { setSelectedLang(lang); toggleDropdown(false); }}
                                className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm text-[var(--text-secondary)] hover:bg-[var(--border-color-alt)]"
                            >
                                <lang.flag className="w-5 h-5 rounded-sm" />
                                <span>{lang.name}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

const InfoCardWithAudio: React.FC<InfoCardWithAudioProps> = ({ title, description, audioId, icon }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    return (
        <div className={`glass-card-style p-4 flex flex-col items-start text-left transition-all ${isDropdownOpen ? 'z-20' : 'z-10'}`}>
            <div className="flex justify-between items-start w-full gap-2">
                <div className="flex items-center gap-3">
                    {icon && (
                        <div className="w-10 h-10 bg-black/30 rounded-lg flex items-center justify-center text-[var(--primary)] flex-shrink-0">
                            {icon}
                        </div>
                    )}
                    <h3 className="text-lg font-bold text-[var(--text-primary)]">{title}</h3>
                </div>
                <AudioControl audioId={audioId} onToggleDropdown={setIsDropdownOpen} />
            </div>
            <p className="text-[var(--text-secondary)] mt-3">{description}</p>
        </div>
    );
};

export default InfoCardWithAudio;