import React from 'react';
import { useTranslation } from 'react-i18next';
import { VideoCameraIcon, PencilSquareIcon, SparklesIcon } from '../components/icons/Icons';
import { AudioControl } from '../components/skeletons/VideoSkeleton';
import VideoUploadArea from '../components/VideoUploadArea';

const Step: React.FC<{ icon: React.ReactNode; title: string; description: string; audioId: string; stepNumber: number; }> = ({ icon, title, description, audioId, stepNumber }) => {
    const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
    const [isHovered, setIsHovered] = React.useState(false);
    
    return (
        <div 
            className={`group relative transition-all duration-500 ${isDropdownOpen ? 'z-20' : 'z-10'}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Background glow effect */}
            <div className={`absolute -inset-2 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-3xl blur-xl transition-all duration-500 ${isHovered ? 'opacity-100 scale-105' : 'opacity-0 scale-95'}`}></div>
            
            {/* Main card */}
            <div className="relative bg-white/80 backdrop-blur-xl border border-white/30 rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]">
                <div className="flex items-start gap-6">
                    {/* Step number badge */}
                    <div className="relative flex-shrink-0">
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-lg">
                            <span className="text-white font-bold text-lg">{stepNumber}</span>
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
                            {icon}
                        </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-grow">
                        <h3 className="text-xl font-bold text-[var(--text-primary)] mb-3 group-hover:text-purple-600 transition-colors duration-300">
                            {title}
                        </h3>
                        <p className="text-[var(--text-secondary)] leading-relaxed mb-4">
                            {description}
                        </p>
                        
                        {/* Progress bar */}
                        <div className="w-full bg-gray-200 rounded-full h-2 mb-4 overflow-hidden">
                            <div className={`h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-1000 ${isHovered ? 'w-full' : 'w-0'}`}></div>
                        </div>
                        
                        {/* Audio control */}
                        <div className="flex justify-between items-center">
                            <AudioControl audioId={audioId} onToggleDropdown={setIsDropdownOpen} />
                            <div className="text-xs text-[var(--text-muted)] font-medium bg-purple-100 px-3 py-1 rounded-full">
                                Krok {stepNumber}/3
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DiscoverPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="flex-grow">
            {/* Modern Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="absolute inset-0 opacity-50" style={{backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23667eea\" fill-opacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"1\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"}}></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md rounded-full px-6 py-3 mb-6 border border-white/20">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Tutorial na żywo</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent mb-6 leading-tight">
                            {t('info_discover_tutorial_title')}
                        </h1>
                        <p className="text-xl text-[var(--text-secondary)] max-w-4xl mx-auto leading-relaxed">
                            {t('info_discover_tutorial_intro')}
                        </p>
                        <div className="flex flex-wrap justify-center gap-4 mt-8">
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20">
                                <span className="text-sm font-medium text-[var(--text-primary)]">📱 Interaktywny</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20">
                                <span className="text-sm font-medium text-[var(--text-primary)]">🎯 Praktyczny</span>
                            </div>
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl px-4 py-2 border border-white/20">
                                <span className="text-sm font-medium text-[var(--text-primary)]">⚡ Szybki</span>
                            </div>
                        </div>
                    </header>
                </div>
            </section>

            {/* Tutorial Content Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-purple-50/30"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 items-start">
                        {/* iPhone Mockup - Enhanced */}
                        <div className="xl:col-span-5 flex justify-center">
                            <div className="relative">
                                <div className="absolute -inset-4 bg-gradient-to-r from-purple-500/20 to-blue-500/20 rounded-3xl blur-xl"></div>
                                <VideoUploadArea 
                                    title="Samouczek Odkrywania"
                                    subtitle="Film pokazujący jak odkrywać treści"
                                />
                            </div>
                        </div>
                        
                        {/* Tutorial Steps - Enhanced */}
                        <div className="xl:col-span-7">
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
                                    Jak to działa?
                                </h2>
                                <p className="text-lg text-[var(--text-secondary)] mb-8">
                                    Poznaj 3 proste kroki do mistrzostwa w odkrywaniu treści
                                </p>
                            </div>
                            <div className="space-y-8">
                                <Step
                                    icon={<VideoCameraIcon className="w-5 h-5" />}
                                    title={t('info_discover_step1_title')}
                                    description={t('info_discover_step1_desc')}
                                    audioId="info_discover_step1_audio"
                                    stepNumber={1}
                                />
                                <Step
                                    icon={<PencilSquareIcon className="w-5 h-5" />}
                                    title={t('info_discover_step2_title')}
                                    description={t('info_discover_step2_desc')}
                                    audioId="info_discover_step2_audio"
                                    stepNumber={2}
                                />
                                <Step
                                    icon={<SparklesIcon className="w-5 h-5" />}
                                    title={t('info_discover_step3_title')}
                                    description={t('info_discover_step3_desc')}
                                    audioId="info_discover_step3_audio"
                                    stepNumber={3}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-purple-600/5 to-blue-600/5">
                <div className="container mx-auto px-4 text-center">
                    <div className="bg-white/60 backdrop-blur-lg rounded-3xl p-8 max-w-md mx-auto border border-white/20 shadow-xl">
                        <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                            Gotowy na start?
                        </h3>
                        <p className="text-[var(--text-secondary)] mb-6">
                            Dołącz do tysięcy użytkowników którzy już odkrywają niesamowite treści
                        </p>
                        <a
                            href="https://tikindebuurt.com/auth"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl hover:scale-105 transition-all duration-300 transform shadow-lg hover:shadow-xl"
                        >
                            <span>{t('info_discover_cta')}</span>
                            <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                                <span className="text-sm">→</span>
                            </div>
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DiscoverPage;