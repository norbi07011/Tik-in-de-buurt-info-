import React from 'react';
import { useTranslation } from 'react-i18next';
import { SparklesIcon, PencilSquareIcon, TagIcon } from '../components/icons/Icons';
import { AudioControl } from '../components/skeletons/VideoSkeleton';
import VideoUploadArea from '../components/VideoUploadArea';
import AudioPlayer from '../components/AudioPlayer';

const Step: React.FC<{ icon: React.ReactNode; title: string; description: string; audioId: string; }> = ({ icon, title, description, audioId }) => {
    const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
    return (
        <div className={`glass-card-style p-4 text-center flex flex-col items-center transition-all ${isDropdownOpen ? 'z-20' : 'z-10'}`}>
            <div className="w-12 h-12 bg-black/30 rounded-full flex items-center justify-center text-[var(--primary)] mb-3 flex-shrink-0">
                {icon}
            </div>
            <h3 className="text-lg font-bold text-[var(--text-primary)] mb-2">{title}</h3>
            <p className="text-[var(--text-secondary)]">{description}</p>
            <div className="mt-4 pt-4 border-t border-white/10 w-full flex justify-center">
                <AudioControl audioId={audioId} onToggleDropdown={setIsDropdownOpen} />
            </div>
        </div>
    );
};

const DealsPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <div className="flex-grow">
            {/* Hero Section with Frames */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        {/* Live Badge Frame */}
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Tutorial Okazje</span>
                        </div>
                        
                        {/* Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                {t('info_deals_tutorial_title')}
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                {t('info_deals_tutorial_intro')}
                            </p>
                        </div>
                    </header>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-purple-50/30 border-t border-b border-white/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center">
                        {/* iPhone Mockup Frame */}
                        <div className="flex justify-center">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/30 shadow-2xl">
                                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25">
                                    <VideoUploadArea 
                                        title="Samouczek Okazji"
                                        subtitle="Film pokazujący jak tworzyć okazje"
                                    />
                                </div>
                            </div>
                        </div>
                        
                        {/* Tutorial Content */}
                        <div>
                            {/* Section Title Frame */}
                            <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-6 mb-8 border-2 border-white/30 shadow-xl">
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
                                    Jak to działa?
                                </h2>
                                <p className="text-lg text-[var(--text-secondary)]">
                                    Poznaj 3 proste kroki do tworzenia atrakcyjnych okazji
                                </p>
                            </div>
                            <div className="space-y-6">
                                {/* Step 1 Frame */}
                                <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">1</div>
                                        <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_deals_step1_title')}</h3>
                                        </div>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                        <div className="flex items-center justify-between">
                                            <p className="text-[var(--text-secondary)] flex-1">{t('info_deals_step1_desc')}</p>
                                            <div className="ml-4">
                                                <AudioPlayer audioId="info_deals_step1_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Step 2 Frame */}
                                <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">2</div>
                                        <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_deals_step2_title')}</h3>
                                        </div>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                        <div className="flex items-center justify-between">
                                            <p className="text-[var(--text-secondary)] flex-1">{t('info_deals_step2_desc')}</p>
                                            <div className="ml-4">
                                                <AudioPlayer audioId="info_deals_step2_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Step 3 Frame */}
                                <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">3</div>
                                        <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_deals_step3_title')}</h3>
                                        </div>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                        <div className="flex items-center justify-between">
                                            <p className="text-[var(--text-secondary)] flex-1">{t('info_deals_step3_desc')}</p>
                                            <div className="ml-4">
                                                <AudioPlayer audioId="info_deals_step3_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-16 bg-gradient-to-r from-purple-600/5 to-blue-600/5">
                <div className="container mx-auto px-4 text-center">
                    {/* Main CTA Frame */}
                    <div className="bg-white/25 backdrop-blur-xl rounded-3xl p-8 max-w-md mx-auto border-2 border-white/40 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
                        {/* Title Frame */}
                        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 mb-6 border border-white/30">
                            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                Gotowy na start?
                            </h3>
                        </div>
                        
                        {/* Description Frame */}
                        <div className="bg-white/15 backdrop-blur-sm rounded-xl p-4 mb-6 border border-white/25">
                            <p className="text-[var(--text-secondary)]">
                                Załóż konto i zacznij tworzyć niesamowite okazje już dziś
                            </p>
                        </div>
                        
                        {/* Button Frame */}
                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20">
                            <a
                                href="https://tikindebuurt.com/auth"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl hover:scale-105 transition-all duration-300 transform shadow-lg hover:shadow-xl border-2 border-white/30"
                            >
                                <span>{t('info_deals_cta')}</span>
                                <div className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center border border-white/40">
                                    <span className="text-sm">→</span>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default DealsPage;