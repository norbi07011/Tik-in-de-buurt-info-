import React from 'react';
import { useTranslation } from 'react-i18next';
import { HomeModernIcon, PencilSquareIcon, CameraIcon } from '../components/icons/Icons';
import PropertyCard from '../components/PropertyCard';
import { MOCK_PROPERTY_LISTINGS } from '../constants';
import AudioPlayer from '../components/AudioPlayer';

const RealEstatePage: React.FC = () => {
    const { t } = useTranslation();
    const listingExample = MOCK_PROPERTY_LISTINGS[1];

    return (
        <div className="flex-grow">
            {/* Hero Section with Frames */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Tutorial Nieruchomości</span>
                        </div>
                        {/* Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                {t('info_real_estate_tutorial_title')}
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                {t('info_real_estate_tutorial_intro')}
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
                        {/* Property Card with Frame */}
                        <div className="lg:order-2 flex justify-center">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/30 shadow-2xl">
                                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25">
                                    <div className="w-full max-w-sm">
                                        <PropertyCard listing={listingExample} />
                                    </div>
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
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_real_estate_step1_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_real_estate_step1_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_real_estate_step1_audio" />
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
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_real_estate_step2_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_real_estate_step2_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_real_estate_step2_audio" />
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
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_real_estate_step3_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_real_estate_step3_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_real_estate_step3_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* CTA Section with Frame */}
            <section className="py-20 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-50/20 via-blue-50/20 to-pink-50/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <div className="bg-white/25 backdrop-blur-xl rounded-3xl p-8 max-w-md mx-auto border-2 border-white/40 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20">
                                <a
                                    href="https://tikindebuurt.com/auth"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 rounded-xl hover:scale-105 transition-all duration-300 transform shadow-lg hover:shadow-xl border-2 border-white/30"
                                >
                                    <span>{t('info_real_estate_cta')}</span>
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

export default RealEstatePage;