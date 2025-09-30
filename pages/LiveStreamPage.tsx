import React from 'react';
import { useTranslation } from 'react-i18next';
import { VideoCameraIcon, ChatBubbleOvalLeftEllipsisIcon, TagIcon, UserIcon, CheckCircleIcon } from '../components/icons/Icons';
import AudioPlayer from '../components/AudioPlayer';

const LiveStreamMockup: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="w-full max-w-lg mx-auto aspect-[9/16] bg-black rounded-3xl border-8 border-gray-800 shadow-2xl flex flex-col relative overflow-hidden">
            {/* Video Area */}
            <div className="absolute inset-0 bg-cover bg-center live-stream-bg"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/50"></div>

            {/* Header Info */}
            <div className="relative z-10 p-4 flex justify-between items-start">
                <div className="flex items-center gap-2">
                    <img src="https://i.imgur.com/8p8YJH8.png" className="w-10 h-10 rounded-full border-2 border-white" alt="logo"/>
                    <div>
                        <p className="font-bold text-white text-sm">Fashion Store</p>
                        <p className="text-xs text-gray-300">Rotterdam</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                    <div className="bg-red-600 px-2 py-0.5 rounded">LIVE</div>
                    <div className="bg-black/50 px-2 py-0.5 rounded">1.2k</div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="relative z-10 flex-1 flex flex-col justify-end p-4 space-y-2 text-white text-xs overflow-hidden">
                <div className="bg-black/40 p-2 rounded-lg max-w-xs"><b className="text-blue-300">Anna:</b> Wow, love that jacket!</div>
                <div className="bg-black/40 p-2 rounded-lg max-w-xs"><b className="text-green-300">Mark:</b> What's the price?</div>
                <div className="bg-blue-600/60 p-2 rounded-lg max-w-xs self-end"><b className="text-yellow-200">Fashion Store:</b> It's €79.99! I'll pin it now.</div>
            </div>

            {/* Pinned Product */}
            <div className="relative z-10 p-4 border-t-2 border-dashed border-[var(--primary)]/50 bg-black/60">
                 <div className="flex items-center gap-3">
                    <TagIcon className="w-6 h-6 text-[var(--primary)] flex-shrink-0"/>
                    <div>
                        <p className="font-bold text-white text-sm">Pinned: Denim Jacket</p>
                        <p className="text-xs text-gray-300">€79.99 - Available in S, M, L</p>
                    </div>
                 </div>
            </div>
        </div>
    );
};

const LiveStreamPage: React.FC = () => {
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
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Tutorial Live Stream</span>
                        </div>
                        
                        {/* Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                {t('info_livestream_tutorial_title')}
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                {t('info_livestream_tutorial_intro')}
                            </p>
                        </div>
                    </header>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-purple-50/30 border-t border-b border-white/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 items-center mb-16">
                        {/* LiveStream Mockup Frame */}
                        <div className="lg:order-2 flex justify-center">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/30 shadow-2xl">
                                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25">
                                    <LiveStreamMockup />
                                </div>
                            </div>
                        </div>
                        
                        {/* Horizontal Numbered Cards */}
                        <div className="lg:order-1">
                            <div className="space-y-8">
                                {/* Card 1 */}
                                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300">
                                    <div className="flex items-center gap-6">
                                        <div className="flex-shrink-0">
                                            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl border-2 border-white/30">
                                                <span className="text-2xl font-bold text-white">1</span>
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 mb-4 border border-white/25">
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_livestream_step1_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_livestream_step1_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_livestream_step1_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 2 */}
                                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300">
                                    <div className="flex items-center gap-6">
                                        <div className="flex-shrink-0">
                                            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl border-2 border-white/30">
                                                <span className="text-2xl font-bold text-white">2</span>
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 mb-4 border border-white/25">
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_livestream_step2_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_livestream_step2_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_livestream_step2_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 3 */}
                                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300">
                                    <div className="flex items-center gap-6">
                                        <div className="flex-shrink-0">
                                            <div className="w-16 h-16 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl border-2 border-white/30">
                                                <span className="text-2xl font-bold text-white">3</span>
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 mb-4 border border-white/25">
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_livestream_step3_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_livestream_step3_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_livestream_step3_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    {/* CTA Frame */}
                    <div className="text-center">
                        <div className="bg-white/25 backdrop-blur-xl rounded-3xl p-8 max-w-md mx-auto border-2 border-white/40 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20">
                                <a
                                    href="https://tikindebuurt.com/auth"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white bg-gradient-to-r from-red-500 to-pink-500 rounded-xl hover:scale-105 transition-all duration-300 transform shadow-lg hover:shadow-xl border-2 border-white/30"
                                >
                                    <span>{t('info_livestream_cta')}</span>
                                    <div className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center border border-white/40">
                                        <span className="text-sm">→</span>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default LiveStreamPage;