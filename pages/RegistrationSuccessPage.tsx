
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { Page } from '../types';
import { MOCK_PLANS } from '../constants';
import { CheckIcon } from '../components/icons/Icons';

const PricingPage: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useStore(state => state.navigate);

    return (
        <div className="flex-grow">
            {/* Ultra Modern Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        {/* Live Badge Frame */}
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Plany Live</span>
                        </div>
                        
                        {/* Main Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                Plany Subskrypcji
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                Wybierz idealny plan dla swojej firmy i zacznij przyciągać więcej klientów już dziś
                            </p>
                        </div>
                    </header>
                </div>
            </section>

            {/* Ultra Modern Pricing Cards Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-50/30 to-pink-50/30 border-t border-b border-white/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    {/* Features Overview Banner */}
                    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl mb-12 max-w-4xl mx-auto">
                        <div className="text-center">
                            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent mb-4">
                                ✨ Wszystkie plany zawierają
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                                <div className="bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                    <div className="text-2xl mb-2">🚀</div>
                                    <p className="text-sm font-semibold text-[var(--text-primary)]">Natychmiastowa aktywacja</p>
                                </div>
                                <div className="bg-gradient-to-r from-blue-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                    <div className="text-2xl mb-2">📱</div>
                                    <p className="text-sm font-semibold text-[var(--text-primary)]">Panel zarządzania</p>
                                </div>
                                <div className="bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-4 border border-white/30">
                                    <div className="text-2xl mb-2">💎</div>
                                    <p className="text-sm font-semibold text-[var(--text-primary)]">Wsparcie premium</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Pricing Cards Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {MOCK_PLANS.map((plan, index) => (
                            <div
                                key={plan.id}
                                className={`group relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 transition-all duration-500 hover:scale-[1.03] hover:shadow-3xl flex flex-col text-center overflow-hidden ${
                                    plan.isPopular 
                                        ? 'border-purple-400/60 bg-white/15 ring-4 ring-purple-400/30 shadow-purple-500/25 shadow-2xl' 
                                        : 'border-white/20 shadow-2xl hover:border-purple-300/50'
                                }`}
                                data-delay={index * 200}
                            >
                                {/* Animated Background Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-blue-600/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                
                                {/* Popular Badge */}
                                {plan.isPopular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                                        <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 text-white text-xs font-bold px-6 py-3 rounded-full uppercase tracking-wider shadow-xl border-2 border-white/30 animate-pulse">
                                            <span className="flex items-center gap-2">
                                                <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                                                Najpopularniejszy
                                            </span>
                                        </div>
                                    </div>
                                )}
                                
                                {/* Plan Header */}
                                <div className="relative z-10 mb-6 mt-4">
                                    <div className="bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-500/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/40 mb-4">
                                        <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
                                            {t(plan.nameKey)}
                                        </h2>
                                    </div>
                                </div>
                                
                                {/* Price Display */}
                                <div className="relative z-10 mb-6">
                                    <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/25 group-hover:bg-white/20 transition-all duration-300">
                                        {plan.originalPrice && (
                                            <div className="flex items-center justify-center gap-2 mb-2">
                                                <span className="text-lg text-gray-400 line-through">€{plan.originalPrice.toFixed(2)}</span>
                                                <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-bounce">
                                                    SAVE {Math.round(((plan.originalPrice - plan.price) / plan.originalPrice) * 100)}%
                                                </div>
                                            </div>
                                        )}
                                        <div className="flex items-baseline justify-center gap-1 mb-2">
                                            <span className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
                                                €{plan.price.toFixed(0)}
                                            </span>
                                            <span className="text-lg text-[var(--text-secondary)]">.{(plan.price % 1).toFixed(2).slice(2)}</span>
                                        </div>
                                        <p className="text-sm text-[var(--text-secondary)] font-semibold">/ {t(plan.intervalKey)}</p>
                                        {plan.priceNoteKey && (
                                            <div className="mt-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl px-3 py-2 border border-purple-300/30">
                                                <p className="text-xs font-bold text-purple-700">{t(plan.priceNoteKey)}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                {/* Features List */}
                                <div className="relative z-10 flex-grow mb-6">
                                    <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 group-hover:bg-white/15 transition-all duration-300">
                                        <h3 className="text-lg font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                                            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                            Funkcje
                                        </h3>
                                        <ul className="space-y-3 text-left">
                                            {plan.features.map((feature, featureIndex) => (
                                                <li key={feature} className="flex items-start gap-3 group/item hover:bg-white/10 rounded-lg p-2 transition-all duration-200">
                                                    <div className="relative">
                                                        <CheckIcon className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform duration-200" />
                                                        <div className="absolute inset-0 bg-green-400/20 rounded-full scale-0 group-hover/item:scale-150 transition-transform duration-300"></div>
                                                    </div>
                                                    <span className="text-sm text-[var(--text-secondary)] font-medium leading-relaxed group-hover/item:text-[var(--text-primary)] transition-colors duration-200">
                                                        {t(feature)}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                                
                                {/* CTA Button */}
                                <div className="relative z-10">
                                    <div className="bg-white/20 backdrop-blur-md rounded-3xl p-4 border border-white/30 group-hover:bg-white/25 transition-all duration-300">
                                        <button
                                            onClick={() => navigate(Page.Auth)}
                                            className={`group/btn relative w-full py-4 px-6 font-bold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg overflow-hidden ${
                                                plan.isPopular 
                                                    ? 'bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 text-white border-2 border-white/30' 
                                                    : 'bg-white/90 text-purple-700 hover:bg-white border-2 border-purple-200 hover:border-purple-400'
                                            }`}
                                        >
                                            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                                            <span className="relative z-10 flex items-center justify-center gap-2">
                                                <span>🚀</span>
                                                Wybierz Plan
                                                <span className="transform group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA Section */}
                    <div className="mt-16 text-center">
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl max-w-4xl mx-auto">
                            <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent mb-4">
                                🎯 Gotowy na rozwój?
                            </h3>
                            <p className="text-lg text-[var(--text-secondary)] mb-6 leading-relaxed">
                                Dołącz do tysięcy firm, które już rozwijają swoją działalność z Tik in de buurt
                            </p>
                            <div className="flex flex-wrap justify-center gap-4">
                                <div className="bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                                    <span className="text-sm font-semibold text-[var(--text-primary)]">✅ Bez zobowiązań</span>
                                </div>
                                <div className="bg-gradient-to-r from-blue-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                                    <span className="text-sm font-semibold text-[var(--text-primary)]">🔄 Subskrypcja do końca okresu</span>
                                </div>
                                <div className="bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl px-6 py-3 border border-white/30">
                                    <span className="text-sm font-semibold text-[var(--text-primary)]">✅ Natychmiastowy dostęp</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PricingPage;
