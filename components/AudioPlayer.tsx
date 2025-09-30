import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PlayIcon, PauseIcon, SpeakerWaveIcon, LanguageIcon } from './icons/Icons';

interface AudioPlayerProps {
    audioId: string; // np. "discover_step1", "businesses_step2"
    className?: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ audioId, className = "" }) => {
    const { t, i18n } = useTranslation();
    const [isPlaying, setIsPlaying] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(i18n.language || 'nl');
    const [showLanguageMenu, setShowLanguageMenu] = useState(false);
    const audioRef = useRef<HTMLAudioElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);

    const languages = [
        { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
        { code: 'pl', name: 'Polski', flag: '🇵🇱' },
        { code: 'en', name: 'English', flag: '🇺🇸' }
    ];

    // Ścieżka do pliku audio
    const audioPath = `/audio/${selectedLanguage}/${audioId}.mp3`;

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowLanguageMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handlePlay = async () => {
        if (!audioRef.current) return;

        try {
            setIsLoading(true);
            
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                // Reset audio to beginning
                audioRef.current.currentTime = 0;
                await audioRef.current.play();
                setIsPlaying(true);
            }
        } catch (error) {
            console.error('Audio playback error:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLanguageChange = (langCode: string) => {
        setSelectedLanguage(langCode);
        setShowLanguageMenu(false);
        
        // Stop current audio if playing
        if (isPlaying && audioRef.current) {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    };

    const handleAudioEnd = () => {
        setIsPlaying(false);
    };

    const handleAudioError = () => {
        setIsLoading(false);
        setIsPlaying(false);
        console.warn(`Audio file not found: ${audioPath}`);
    };

    const selectedLang = languages.find(lang => lang.code === selectedLanguage) || languages[0];

    return (
        <div className={`bg-white/25 backdrop-blur-md rounded-xl p-4 border border-white/30 ${className}`}>
            <div className="flex items-center justify-between">
                {/* Audio Controls */}
                <div className="flex items-center space-x-3">
                    <button
                        onClick={handlePlay}
                        disabled={isLoading}
                        className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : isPlaying ? (
                            <PauseIcon className="w-5 h-5" />
                        ) : (
                            <PlayIcon className="w-5 h-5 ml-0.5" />
                        )}
                    </button>
                    
                    <div className="flex items-center space-x-2">
                        <SpeakerWaveIcon className="w-4 h-4 text-[var(--text-secondary)]" />
                        <span className="text-sm text-[var(--text-secondary)]">
                            {t('audio_narration')}
                        </span>
                    </div>
                </div>

                {/* Language Selector */}
                <div className="relative" ref={menuRef}>
                    <button
                        onClick={() => setShowLanguageMenu(!showLanguageMenu)}
                        className="flex items-center space-x-2 bg-white/20 hover:bg-white/30 rounded-lg px-3 py-2 transition-colors duration-200"
                    >
                        <span className="text-lg">{selectedLang.flag}</span>
                        <span className="text-sm font-medium text-[var(--text-primary)]">
                            {selectedLang.code.toUpperCase()}
                        </span>
                        <LanguageIcon className="w-4 h-4 text-[var(--text-secondary)]" />
                    </button>

                    {showLanguageMenu && (
                        <div className="absolute top-full right-0 mt-2 bg-white/95 backdrop-blur-xl rounded-xl border border-white/30 shadow-2xl z-50 min-w-[150px]">
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    onClick={() => handleLanguageChange(lang.code)}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-white/20 transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl ${
                                        selectedLanguage === lang.code ? 'bg-blue-500/20' : ''
                                    }`}
                                >
                                    <span className="text-lg">{lang.flag}</span>
                                    <span className="text-sm font-medium text-gray-800">
                                        {lang.name}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Hidden Audio Element */}
            <audio
                ref={audioRef}
                src={audioPath}
                onEnded={handleAudioEnd}
                onError={handleAudioError}
                preload="none"
            />
        </div>
    );
};

export default AudioPlayer;