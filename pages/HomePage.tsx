import React from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { Page } from '../types';
import { SparklesIcon, BuildingStorefrontIcon, VideoCameraIcon, TagIcon, HomeModernIcon, GlobeEuropeAfricaIcon } from '../components/icons/Icons';

const FeatureCard: React.FC<{ icon: React.ReactNode; title: string; description: string; page: Page; backgroundImage?: string }> = ({ icon, title, description, page, backgroundImage }) => {
    const navigate = useStore(state => state.navigate);
    
    return (
        <div className="parent">
            <div 
                className={`card cursor-pointer ${backgroundImage ? 'feature-card-with-bg' : ''}`}
                onClick={() => navigate(page)}
            >
                {backgroundImage && (
                    <div className="feature-image-container">
                        <img 
                            src={backgroundImage} 
                            alt={title}
                            className="feature-background-image"
                        />
                    </div>
                )}
                <div className="logo">
                    <span className="circle circle1"></span>
                    <span className="circle circle2"></span>
                    <span className="circle circle3"></span>
                </div>
                <div className="glass"></div>
                <div className="content !text-left">
                    <div className={`text-[var(--primary)] mb-3 ${backgroundImage ? 'text-primary-shadow' : ''}`}>{icon}</div>
                    <h3 className={`title !text-xl ${backgroundImage ? 'title-shadow' : ''}`}>{title}</h3>
                    <p className={`text !h-auto mt-2 ${backgroundImage ? 'text-shadow' : ''}`}>{description}</p>
                </div>
                 <div className="bottom justify-end">
                    <button className={`view-more-button ${backgroundImage ? 'view-more-button-enhanced' : ''}`}>
                        Learn More
                    </button>
                </div>
            </div>
        </div>
    );
};

const HomePage: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useStore(state => state.navigate);

    const features = [
        { icon: <VideoCameraIcon className="w-8 h-8"/>, title: t('info_discover_feature_title'), description: t('info_discover_feature_desc'), page: Page.Discover },
        { icon: <BuildingStorefrontIcon className="w-8 h-8"/>, title: t('info_businesses_feature_title'), description: t('info_businesses_feature_desc'), page: Page.Businesses },
        { icon: <TagIcon className="w-8 h-8"/>, title: t('info_deals_feature_title'), description: t('info_deals_feature_desc'), page: Page.Deals, backgroundImage: '/images/Strona z Ekskluzywnymi Okazjami.jpg' },
        { icon: <SparklesIcon className="w-8 h-8"/>, title: t('info_livestream_feature_title'), description: t('info_livestream_feature_desc'), page: Page.LiveStream },
        { icon: <HomeModernIcon className="w-8 h-8"/>, title: t('info_wall_feature_title'), description: t('info_wall_feature_desc'), page: Page.Wall, backgroundImage: '/images/Twoja własna Tablica.jpg' },
        { icon: <GlobeEuropeAfricaIcon className="w-8 h-8"/>, title: t('info_jobs_feature_title'), description: t('info_jobs_feature_desc'), page: Page.Jobs, backgroundImage: '/images/Znajdź Fachowca.jpg' },
    ];

    return (
        <div className="flex-grow">
            {/* Hero Section */}
            <section className="min-h-screen flex items-center justify-center px-6 relative">
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100 via-blue-100 to-pink-100"></div>
                
                {/* Content Container */}
                <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    
                    {/* Left Side - Video */}
                    <div className="order-2 lg:order-1">
                        <div className="relative group">
                            <video 
                                autoPlay 
                                loop 
                                muted 
                                playsInline
                                className="w-full h-auto max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/20 backdrop-blur-sm hover:scale-105 transition-all duration-300"
                            >
                                <source src="/videos/okładka strony w pętli.mp4" type="video/mp4" />
                                Twoja przeglądarka nie obsługuje wideo HTML5.
                            </video>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl pointer-events-none"></div>
                        </div>
                    </div>

                    {/* Right Side - Text and Button */}
                    <div className="order-1 lg:order-2 text-center lg:text-left">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black mb-8 animate-fade-in-up bg-gradient-to-r from-purple-600 via-blue-600 to-pink-600 bg-clip-text text-transparent">
                            {t('info_hero_title')}
                        </h1>
                        <p className="text-lg md:text-xl lg:text-2xl mb-10 leading-relaxed animate-fade-in-up animation-delay-150 text-gray-700">
                            {t('info_hero_subtitle')}
                        </p>
                        <div className="animate-fade-in-up animation-delay-300">
                            <a href="https://tikindebuurt.com/auth" target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 font-bold text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl hover:scale-105 transition-all duration-300 transform shadow-xl hover:shadow-2xl">
                                {t('get_started')}
                            </a>
                        </div>
                    </div>
                    
                </div>
            </section>

            {/* What Is It Section */}
             <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/50 to-transparent"></div>
                <div className="container mx-auto px-4 text-center max-w-5xl relative z-10">
                    <h2 className="text-headline font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-6">{t('info_what_is_it_title')}</h2>
                    <p className="text-body-lg text-[var(--text-secondary)] leading-relaxed max-w-3xl mx-auto">{t('info_what_is_it_desc')}</p>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100/30 via-blue-100/30 to-pink-100/30"></div>
                 <div className="container mx-auto px-4 text-center relative z-10">
                    <h2 className="text-headline font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">{t('info_features_title')}</h2>
                    <p className="text-body text-[var(--text-secondary)] mb-16 max-w-2xl mx-auto">{t('info_features_subtitle')}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {features.map((feature, index) => (
                           <FeatureCard key={index} {...feature} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
