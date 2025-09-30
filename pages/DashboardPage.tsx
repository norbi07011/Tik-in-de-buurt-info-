import React from 'react';
import { useTranslation } from 'react-i18next';
import { PresentationChartLineIcon, ChartPieIcon, SparklesIcon } from '../components/icons/Icons';
import AudioPlayer from '../components/AudioPlayer';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const mockData = [
    { name: 'Week 1', views: 400, clicks: 240 },
    { name: 'Week 2', views: 300, clicks: 139 },
    { name: 'Week 3', views: 200, clicks: 980 },
    { name: 'Week 4', views: 278, clicks: 390 },
];


const AnalyticsPage: React.FC = () => {
    const { t } = useTranslation();
    
    return (
        <div className="flex-grow">
            {/* Hero Section with Frames */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Tutorial Analityka</span>
                        </div>
                        {/* Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                {t('analytics_title')}
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                {t('analytics_intro')}
                            </p>
                        </div>
                    </header>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-purple-50/30 border-t border-b border-white/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-start mb-16">
                        {/* Horizontal Numbered Cards */}
                        <div className="lg:order-1">
                            <div className="space-y-6">
                                {/* Card 1 */}
                                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white/30">
                                                <span className="text-lg font-bold text-white">1</span>
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/25">
                                                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">{t('analytics_dashboard_title')}</h3>
                                                <p className="text-sm text-[var(--text-secondary)]">{t('analytics_dashboard_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 border border-white/30">
                                                <AudioPlayer audioId="analytics_dashboard_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 2 */}
                                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white/30">
                                                <span className="text-lg font-bold text-white">2</span>
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/25">
                                                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">{t('analytics_metrics_title')}</h3>
                                                <p className="text-sm text-[var(--text-secondary)]">{t('analytics_metrics_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 border border-white/30">
                                                <AudioPlayer audioId="analytics_metrics_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Card 3 */}
                                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white/30">
                                                <span className="text-lg font-bold text-white">3</span>
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <div className="bg-white/15 backdrop-blur-md rounded-xl p-3 border border-white/25">
                                                <h3 className="text-lg font-bold text-[var(--text-primary)] mb-1">{t('analytics_optimize_title')}</h3>
                                                <p className="text-sm text-[var(--text-secondary)]">{t('analytics_optimize_desc')}</p>
                                            </div>
                                        </div>
                                        <div className="flex-shrink-0">
                                            <div className="bg-white/20 backdrop-blur-md rounded-xl p-2 border border-white/30">
                                                <AudioPlayer audioId="analytics_optimize_audio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Chart Frame - Simplified and Larger */}
                        <div className="lg:order-2">
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/30 shadow-2xl">
                                <div className="mb-4">
                                    <h3 className="text-xl font-bold text-[var(--text-primary)] mb-2">{t('example_chart')}</h3>
                                    <p className="text-sm text-[var(--text-secondary)]">Przykład wykresu analityki dla Twojej działalności</p>
                                </div>
                                <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-4 border border-white/30">
                                    <div className="h-[400px]">
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={mockData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                                                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                                                    </linearGradient>
                                                </defs>
                                                <XAxis 
                                                    dataKey="name" 
                                                    stroke="rgba(255,255,255,0.7)" 
                                                    fontSize={12}
                                                    tickLine={false}
                                                    axisLine={false}
                                                />
                                                <YAxis 
                                                    stroke="rgba(255,255,255,0.7)" 
                                                    fontSize={12}
                                                    tickLine={false}
                                                    axisLine={false}
                                                />
                                                <CartesianGrid stroke="rgba(255, 255, 255, 0.1)" strokeDasharray="3 3"/>
                                                <Tooltip 
                                                    contentStyle={{ 
                                                        backgroundColor: 'rgba(255,255,255,0.1)', 
                                                        border: '1px solid rgba(255,255,255,0.3)',
                                                        borderRadius: '12px',
                                                        backdropFilter: 'blur(10px)'
                                                    }}
                                                />
                                                <Area 
                                                    type="monotone" 
                                                    dataKey="views" 
                                                    stroke="#8b5cf6" 
                                                    strokeWidth={2}
                                                    fill="url(#colorViews)" 
                                                />
                                            </AreaChart>
                                        </ResponsiveContainer>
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
                                    <span>{t('analytics_cta')}</span>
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

export default AnalyticsPage;