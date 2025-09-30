import React from 'react';
import { useTranslation } from 'react-i18next';
import { InformationCircleIcon, ImageIcon, ChatBubbleOvalLeftEllipsisIcon, SparklesIcon, BookOpenIcon, PhotoIcon } from '../components/icons/Icons';
import InfoCardWithAudio from '../components/skeletons/VideoSkeleton';
import VideoUploadArea from '../components/VideoUploadArea';
import AudioPlayer from '../components/AudioPlayer';

const BusinessesPage: React.FC = () => {
    const { t } = useTranslation();
    
    const advancedTips = [
        {
            icon: <BookOpenIcon className="w-8 h-8" />,
            title: t('info_businesses_advanced_story_title'),
            description: t('info_businesses_advanced_story_desc'),
            audioId: 'businesses_advanced_story_audio'
        },
        {
            icon: <PhotoIcon className="w-8 h-8" />,
            title: t('info_businesses_advanced_gallery_title'),
            description: t('info_businesses_advanced_gallery_desc'),
            audioId: 'businesses_advanced_gallery_audio'
        },
        {
            icon: <ChatBubbleOvalLeftEllipsisIcon className="w-8 h-8" />,
            title: t('info_businesses_advanced_reviews_title'),
            description: t('info_businesses_advanced_reviews_desc'),
            audioId: 'businesses_advanced_reviews_audio'
        }
    ];

    return (
        <div className="flex-grow">
            {/* Hero Section with Frames */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Tutorial Firmy</span>
                        </div>
                        
                        {/* Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                {t('info_businesses_tutorial_title')}
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                {t('info_businesses_tutorial_intro')}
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
                                        title="Samouczek Firm"
                                        subtitle="Film pokazujący jak znajdować firmy"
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
                                    Poznaj 3 proste kroki do znajdowania najlepszych firm w okolicy
                                </p>
                            </div>
                            
                            <div className="space-y-6">
                                {/* Step 1 Frame */}
                                <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">1</div>
                                        <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_businesses_step1_title')}</h3>
                                        </div>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                        <div className="flex items-center justify-between">
                                            <p className="text-[var(--text-secondary)] flex-1">{t('info_businesses_step1_desc')}</p>
                                            <div className="ml-4">
                                                <AudioPlayer audioId="info_businesses_step1_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Step 2 Frame */}
                                <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">2</div>
                                        <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_businesses_step2_title')}</h3>
                                        </div>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                        <div className="flex items-center justify-between">
                                            <p className="text-[var(--text-secondary)] flex-1">{t('info_businesses_step2_desc')}</p>
                                            <div className="ml-4">
                                                <AudioPlayer audioId="info_businesses_step2_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Step 3 Frame */}
                                <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">3</div>
                                        <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_businesses_step3_title')}</h3>
                                        </div>
                                    </div>
                                    <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                        <div className="flex items-center justify-between">
                                            <p className="text-[var(--text-secondary)] flex-1">{t('info_businesses_step3_desc')}</p>
                                            <div className="ml-4">
                                                <AudioPlayer audioId="info_businesses_step3_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Advanced Tips Section */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-indigo-50/20 to-purple-50/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <div className="bg-white/15 backdrop-blur-xl rounded-3xl p-8 mb-8 border-2 border-white/30 shadow-2xl max-w-4xl mx-auto">
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">{t('info_businesses_advanced_title')}</h2>
                        </div>
                        
                        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-3xl mx-auto mb-8">
                            <p className="text-lg text-[var(--text-secondary)]">{t('info_businesses_advanced_desc')}</p>
                        </div>
                    </div>
                    
                    <div className="space-y-6">
                        {/* Advanced Tip 1 Frame - Horizontal like DiscoverPage */}
                        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">4</div>
                                <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                    <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_businesses_advanced_story_title')}</h3>
                                </div>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                <div className="flex items-center justify-between">
                                    <p className="text-[var(--text-secondary)] flex-1">{t('info_businesses_advanced_story_desc')}</p>
                                    <div className="ml-4">
                                        <AudioPlayer audioId="businesses_advanced_story_audio" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Advanced Tip 2 Frame - Horizontal like DiscoverPage */}
                        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">5</div>
                                <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                    <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_businesses_advanced_gallery_title')}</h3>
                                </div>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                <div className="flex items-center justify-between">
                                    <p className="text-[var(--text-secondary)] flex-1">{t('info_businesses_advanced_gallery_desc')}</p>
                                    <div className="ml-4">
                                        <AudioPlayer audioId="businesses_advanced_gallery_audio" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Advanced Tip 3 Frame - Horizontal like DiscoverPage */}
                        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-6 border-2 border-white/40 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02]">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg border-2 border-white/30">6</div>
                                <div className="bg-white/30 backdrop-blur-md rounded-xl px-4 py-2 border border-white/40">
                                    <h3 className="text-xl font-bold text-[var(--text-primary)]">{t('info_businesses_advanced_reviews_title')}</h3>
                                </div>
                            </div>
                            <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/30">
                                <div className="flex items-center justify-between">
                                    <p className="text-[var(--text-secondary)] flex-1">{t('info_businesses_advanced_reviews_desc')}</p>
                                    <div className="ml-4">
                                        <AudioPlayer audioId="businesses_advanced_reviews_audio" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BusinessesPage;
