import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircleIcon } from '../components/icons/Icons';

const StarterPlanPage: React.FC = () => {
    const { t } = useTranslation();

    const initialTasks = {
        week1: [false, false, false, false],
        week2: [false, false, false],
        week3: [false, false, false],
        week4: [false, false, false],
    };

    const [tasks, setTasks] = useState(initialTasks);

    const handleToggleTask = (week: keyof typeof initialTasks, taskIndex: number) => {
        setTasks(prev => {
            const newWeekTasks = [...prev[week]];
            newWeekTasks[taskIndex] = !newWeekTasks[taskIndex];
            return { ...prev, [week]: newWeekTasks };
        });
    };
    
    const playAudio = (audioId: string) => {
        const audio = document.getElementById(audioId) as HTMLAudioElement;
        if (audio) audio.play().catch(console.error);
    };

    const TaskItem: React.FC<{ week: keyof typeof initialTasks; index: number; text: string; }> = ({ week, index, text }) => {
        const isCompleted = tasks[week][index];
        
        return (
            <li
                className="group cursor-pointer transition-all duration-300 hover:scale-[1.02]"
                onClick={() => handleToggleTask(week, index)}
            >
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-white/15">
                    <div className="flex items-center gap-4">
                        {/* Turbo Modern Animated Checkbox */}
                        <div className="relative flex-shrink-0">
                            <div className={`w-8 h-8 rounded-xl border-2 transition-all duration-500 transform group-hover:scale-110 ${
                                isCompleted 
                                    ? 'bg-gradient-to-br from-purple-500 via-blue-500 to-pink-500 border-purple-400 shadow-lg shadow-purple-500/30' 
                                    : 'border-white/40 bg-white/10 group-hover:border-purple-400/60 group-hover:bg-white/20'
                            }`}>
                                {/* Animated Checkmark */}
                                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                                    isCompleted ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                                }`}>
                                    <svg 
                                        className="w-5 h-5 text-white drop-shadow-sm" 
                                        fill="none" 
                                        viewBox="0 0 24 24" 
                                        stroke="currentColor"
                                        strokeWidth="3"
                                    >
                                        <path 
                                            strokeLinecap="round" 
                                            strokeLinejoin="round" 
                                            d="M5 13l4 4L19 7"
                                            className="animate-pulse"
                                        />
                                    </svg>
                                </div>
                                
                                {/* Ripple Effect */}
                                {isCompleted && (
                                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-400/30 via-blue-400/30 to-pink-400/30 animate-ping"></div>
                                )}
                            </div>
                            
                            {/* Completion Glow */}
                            {isCompleted && (
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-pink-500/20 blur-lg animate-pulse"></div>
                            )}
                        </div>
                        
                        {/* Task Text with Enhanced Typography */}
                        <div className="flex-grow">
                            <span className={`text-base font-medium transition-all duration-300 ${
                                isCompleted 
                                    ? 'text-gray-400 line-through opacity-75' 
                                    : 'text-[var(--text-primary)] group-hover:text-purple-300'
                            }`}>
                                {text}
                            </span>
                            
                            {/* Progress indicator */}
                            {isCompleted && (
                                <div className="mt-1">
                                    <div className="text-xs text-purple-400 font-semibold bg-purple-500/10 rounded-lg px-2 py-1 inline-block">
                                        ✓ Ukończono
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        {/* Completion Badge */}
                        {isCompleted && (
                            <div className="flex-shrink-0">
                                <div className="w-6 h-6 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                                    <CheckCircleIcon className="w-4 h-4 text-white" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </li>
        );
    };

    const planSections = [
        { week: 'week1', title: t('starter_plan_week1_title'), audioId: 'starter_plan_week1_audio', tasks: ['task1', 'task2', 'task3', 'task4']},
        { week: 'week2', title: t('starter_plan_week2_title'), audioId: 'starter_plan_week2_audio', tasks: ['task1', 'task2', 'task3']},
        { week: 'week3', title: t('starter_plan_week3_title'), audioId: 'starter_plan_week3_audio', tasks: ['task1', 'task2', 'task3']},
        { week: 'week4', title: t('starter_plan_week4_title'), audioId: 'starter_plan_week4_audio', tasks: ['task1', 'task2', 'task3']},
    ];

    return (
        <div className="flex-grow">
            {/* Hero Section with Frames */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        {/* Live Badge */}
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Plan Startowy Active</span>
                        </div>
                        
                        {/* Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                {t('starter_plan_title')}
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                {t('starter_plan_intro')}
                            </p>
                        </div>
                    </header>
                </div>
            </section>

            {/* Main Content Section */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-50/30 to-purple-50/30 border-t border-b border-white/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                        {planSections.map((section, sectionIndex) => {
                            const completedTasks = tasks[section.week as keyof typeof initialTasks].filter(Boolean).length;
                            const totalTasks = section.tasks.length;
                            const progressPercentage = (completedTasks / totalTasks) * 100;
                            
                            return (
                                <div key={section.week} className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/20 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-[1.02]">
                                    {/* Week Header with Progress */}
                                    <div className="mb-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="bg-white/20 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/30">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-purple-600 via-blue-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg border-2 border-white/30">
                                                        <span className="text-lg font-bold text-white">{sectionIndex + 1}</span>
                                                    </div>
                                                    <div>
                                                        <h2 className="text-xl font-bold text-[var(--text-primary)]">{section.title}</h2>
                                                        <p className="text-sm text-[var(--text-secondary)]">{completedTasks}/{totalTasks} zadań ukończono</p>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                            {/* Audio Button */}
                                            <div className="bg-white/20 backdrop-blur-md rounded-xl p-3 border border-white/30 hover:bg-white/30 transition-all duration-300">
                                                <button 
                                                    onClick={() => playAudio(section.audioId)} 
                                                    className="text-purple-400 hover:text-purple-300 transition-colors"
                                                    title="Odsłuchaj instrukcje"
                                                >
                                                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 14.142M8.586 7.414A2 2 0 0110 9v6a2 2 0 01-1.414.586l-3 2A1 1 0 014 16.5v-9A1 1 0 015.586 6.5l3 2z" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                        
                                        {/* Progress Bar */}
                                        <div className="bg-white/15 backdrop-blur-sm rounded-xl p-3 border border-white/25">
                                            <div className="flex items-center justify-between text-sm mb-2">
                                                <span className="text-[var(--text-secondary)]">Postęp tygodnia</span>
                                                <span className="text-purple-400 font-semibold">{Math.round(progressPercentage)}%</span>
                                            </div>
                                            <div className="w-full bg-white/20 rounded-full h-3 overflow-hidden">
                                                <div 
                                                    className={`h-full bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 rounded-full transition-all duration-1000 ease-out shadow-lg progress-${Math.round(progressPercentage/5)*5}`}
                                                    data-progress={progressPercentage}
                                                >
                                                    <div className="h-full bg-white/20 animate-pulse"></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Tasks Container */}
                                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/25">
                                        <ul className="space-y-3">
                                            {section.tasks.map((task, index) => (
                                                <TaskItem 
                                                    key={index} 
                                                    week={section.week as keyof typeof initialTasks} 
                                                    index={index} 
                                                    text={t(`starter_plan_${section.week}_${task}`)} 
                                                />
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* CTA Section */}
                    <div className="text-center">
                        <div className="bg-white/25 backdrop-blur-xl rounded-3xl p-8 max-w-md mx-auto border-2 border-white/40 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105">
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/20">
                                <button className="inline-flex items-center gap-2 px-8 py-4 font-bold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 rounded-xl hover:scale-105 transition-all duration-300 transform shadow-lg hover:shadow-xl border-2 border-white/30">
                                    <CheckCircleIcon className="w-5 h-5"/>
                                    <span>{t('starter_plan_cta')}</span>
                                    <div className="w-5 h-5 rounded-full bg-white/30 flex items-center justify-center border border-white/40">
                                        <span className="text-sm">→</span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default StarterPlanPage;