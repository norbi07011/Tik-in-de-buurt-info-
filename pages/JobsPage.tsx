import React from 'react';
import { useTranslation } from 'react-i18next';
import { Page } from '../types';
import { MOCK_FREELANCERS } from '../constants';
import { useStore } from '../store';
import { UserIcon, ImageIcon, ChatBubbleOvalLeftEllipsisIcon, StarIcon } from '../components/icons/Icons';
import AudioPlayer from '../components/AudioPlayer';

const UiverseFreelancerCard: React.FC<{ freelancer: typeof MOCK_FREELANCERS[0] }> = ({ freelancer }) => {
    const { t } = useTranslation();
    const navigate = useStore(state => state.navigate);
    
    const handleViewProfile = () => {
        navigate(Page.FreelancerProfile, freelancer.id);
    };
    
    return (
        <div className="relative w-full max-w-xs mx-auto">
            {/* Ultra Modern Professional Card */}
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 border border-gray-200/50 shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 group overflow-hidden">
                
                {/* Rating Badge - Fixed Position */}
                <div className="absolute top-4 right-4 z-20">
                    <div className="bg-gradient-to-r from-orange-400 to-orange-500 text-white px-3 py-1.5 rounded-full flex items-center gap-1.5 text-sm font-bold shadow-lg">
                        <StarIcon className="w-4 h-4" />
                        <span>{freelancer.rating.toFixed(1)}</span>
                    </div>
                </div>

                {/* Profile Image Section - FINAL FIX - Full Image Visibility */}
                <div className="flex justify-center mb-4 pt-2">
                    <div className="relative">
                        {/* Large container with CONTAIN to show full image */}
                        <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-300/50 shadow-xl bg-white p-1 flex items-center justify-center">
                            <img 
                                src={freelancer.profileImageUrl} 
                                alt={t(freelancer.nameKey)}
                                className="w-full h-full object-contain rounded-full"
                                onError={(e) => {
                                    console.log('❌ Image failed to load:', freelancer.profileImageUrl);
                                    // Fallback to placeholder if image fails
                                    (e.target as HTMLImageElement).src = "https://via.placeholder.com/128x128/4F46E5/FFFFFF?text=JK";
                                }}
                                onLoad={() => {
                                    console.log('✅ Image loaded successfully:', freelancer.profileImageUrl);
                                }}
                            />
                        </div>
                        {/* Professional verification badge */}
                        <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white rounded-full p-2 shadow-lg border-2 border-white">
                            <UserIcon className="w-4 h-4" />
                        </div>
                    </div>
                </div>

                {/* Name Section - High Contrast */}
                <div className="text-center mb-4">
                    <h3 className="text-xl font-bold text-gray-800 mb-1 tracking-wide">
                        {t(freelancer.nameKey)}
                    </h3>
                    <p className="text-blue-600 font-semibold text-base">
                        {t(freelancer.specializationKey)}
                    </p>
                </div>

                {/* Stats Section - Clear and Readable */}
                <div className="flex justify-center items-center gap-4 mb-4 text-sm bg-gray-100/80 rounded-2xl py-2 px-4">
                    <div className="text-center">
                        <div className="text-gray-600 text-xs font-medium">Miasto</div>
                        <div className="text-gray-800 font-bold">{freelancer.city}</div>
                    </div>
                    <div className="w-px h-6 bg-gray-300"></div>
                    <div className="text-center">
                        <div className="text-gray-600 text-xs font-medium">Opinie</div>
                        <div className="text-gray-800 font-bold">{freelancer.reviewCount}</div>
                    </div>
                </div>

                {/* CTA Button - High Contrast */}
                <button 
                    onClick={handleViewProfile}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 text-sm"
                >
                    <UserIcon className="w-4 h-4" />
                    <span>{t('view_profile')}</span>
                </button>
            </div>
        </div>
    );
};

const JobsPage: React.FC = () => {
    const { t } = useTranslation();
    const freelancerExample = MOCK_FREELANCERS[0];

    return (
        <div className="flex-grow">
            {/* Hero Section with Frames */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Tutorial Fachowcy</span>
                        </div>
                        {/* Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                {t('info_jobs_tutorial_title')}
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                {t('info_jobs_tutorial_intro')}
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
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_jobs_step1_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_jobs_step1_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_jobs_step1_audio" />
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
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_jobs_step2_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_jobs_step2_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_jobs_step2_audio" />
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
                                                <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('info_jobs_step3_title')}</h3>
                                                <p className="text-[var(--text-secondary)]">{t('info_jobs_step3_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                                <AudioPlayer audioId="info_jobs_step3_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Freelancer Card with Frame */}
                        <div className="lg:order-2 flex justify-center">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/30 shadow-2xl">
                                <div className="bg-white/15 backdrop-blur-md rounded-2xl p-4 border border-white/25">
                                    <div className="w-full max-w-sm scale-90">
                                        <UiverseFreelancerCard freelancer={freelancerExample} />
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
                                    <span>{t('info_jobs_cta')}</span>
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

export default JobsPage;