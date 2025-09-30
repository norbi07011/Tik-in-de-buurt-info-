import React, { useState, useEffect, useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { useStore } from '../store';
import { api } from '../api';
import { Business, FetchStatus, Page, SubscriptionStatus, Plan, Invoice } from '../types';
import { CheckCircleIcon, XCircleIcon, ClockIcon, InformationCircleIcon, DocumentArrowDownIcon, CheckIcon } from '../components/icons/Icons';
import BusinessProfileSkeleton from '../components/skeletons/BusinessProfileSkeleton';
import { MOCK_PLANS } from '../constants';
import PaymentFlipCard from '../components/PaymentFlipCard';

// --- Reusable Components for this Page ---

const StatusCard: React.FC<{ status: SubscriptionStatus; expiryDate?: string }> = ({ status, expiryDate }) => {
    const { t } = useTranslation();
    const statusConfig = {
        active: { icon: <CheckCircleIcon className="w-8 h-8 text-green-400" />, title: t('status_active'), description: expiryDate ? `${t('subscription_active_until')} ${new Date(expiryDate).toLocaleDateString()}`: '', bgColor: 'bg-green-500/10', borderColor: 'border-green-500/30'},
        inactive: { icon: <XCircleIcon className="w-8 h-8 text-gray-400" />, title: t('status_inactive'), description: t('your_profile_is_inactive'), bgColor: 'bg-gray-500/10', borderColor: 'border-gray-500/30'},
        expired: { icon: <ClockIcon className="w-8 h-8 text-yellow-400" />, title: t('status_expired'), description: t('your_profile_is_inactive'), bgColor: 'bg-yellow-500/10', borderColor: 'border-yellow-500/30'},
        past_due: { icon: <XCircleIcon className="w-8 h-8 text-red-400" />, title: t('status_past_due'), description: t('payment_failed_text'), bgColor: 'bg-red-500/10', borderColor: 'border-red-500/30'},
        canceled: { icon: <XCircleIcon className="w-8 h-8 text-yellow-400" />, title: t('status_canceled'), description: expiryDate ? `Your access ends on ${new Date(expiryDate).toLocaleDateString()}` : '', bgColor: 'bg-yellow-500/10', borderColor: 'border-yellow-500/30'},
    };
    const config = statusConfig[status];
    return (
        <div className={`p-6 rounded-lg border ${config.bgColor} ${config.borderColor} flex items-center gap-4`}>
            {config.icon}
            <div><h3 className="font-bold text-lg text-[var(--text-primary)]">{config.title}</h3><p className="text-sm text-[var(--text-secondary)]">{config.description}</p></div>
        </div>
    );
};

const PlanSelector: React.FC<{ onSubscribe: (planId: string, finalPrice: number) => void, isLoading: boolean }> = ({ onSubscribe, isLoading }) => {
    const { t } = useTranslation();
    const [plans] = useState<Plan[]>(MOCK_PLANS);
    const [discountCodes, setDiscountCodes] = useState<{ [key: string]: string }>({});
    const [promoMessages, setPromoMessages] = useState<{ [key: string]: { textKey: string; type: 'success' | 'error' } | null }>({});
    const [appliedDiscounts, setAppliedDiscounts] = useState<{ [key: string]: number | null }>({});

    const handleCodeChange = (planId: string, code: string) => {
        setDiscountCodes(prev => ({ ...prev, [planId]: code }));
        if (promoMessages[planId]) {
            setPromoMessages(prev => ({ ...prev, [planId]: null }));
        }
    };

    const applyDiscount = (planId: string) => {
        const code = discountCodes[planId]?.toUpperCase();
        if (code === 'PROMO20') {
            setAppliedDiscounts(prev => ({ ...prev, [planId]: 20 }));
            setPromoMessages(prev => ({ ...prev, [planId]: { textKey: 'code_applied', type: 'success' } }));
        } else {
            setAppliedDiscounts(prev => ({ ...prev, [planId]: null }));
            setPromoMessages(prev => ({ ...prev, [planId]: { textKey: 'invalid_code', type: 'error' } }));
        }
    };
    
    const removeDiscount = (planId: string) => {
        setDiscountCodes(prev => ({ ...prev, [planId]: '' }));
        setAppliedDiscounts(prev => ({ ...prev, [planId]: null }));
        setPromoMessages(prev => ({ ...prev, [planId]: null }));
    };

    const getFinalPrice = (plan: Plan): number => {
        const discount = appliedDiscounts[plan.id];
        if (discount) {
            return plan.price * (1 - discount / 100);
        }
        return plan.price;
    };

    return (
        <div className="relative flex-grow w-full flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-600/5 via-blue-600/5 to-pink-500/5">
            {/* Modern Glassmorphism Background */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-400/20 to-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-pink-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-400/20 to-purple-400/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
            </div>
            
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 p-8 max-w-7xl mx-auto">
                {plans.map(plan => {
                    const finalPrice = getFinalPrice(plan);
                    const discountApplied = appliedDiscounts[plan.id] !== null && appliedDiscounts[plan.id] !== undefined;

                    return (
                        <div key={plan.id}
                            className={`group relative bg-white/10 backdrop-blur-xl border-2 rounded-3xl p-8 text-[var(--text-primary)] text-left flex flex-col transition-all duration-500 hover:scale-[1.02] overflow-hidden ${
                                plan.isPopular 
                                    ? 'border-purple-400/60 bg-white/15 ring-4 ring-purple-400/30 shadow-purple-500/25 shadow-2xl' 
                                    : 'border-white/20 shadow-xl hover:border-purple-300/50 hover:shadow-2xl'
                            }`}
                        >
                            {/* Animated Background Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-blue-600/5 to-pink-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            
                            {/* Popular Badge */}
                            {plan.isPopular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                                    <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 text-white text-xs font-bold px-6 py-3 rounded-full uppercase tracking-wider shadow-xl border-2 border-white/30 animate-pulse">
                                        <span className="flex items-center gap-2">
                                            <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                                            {t('most_popular')}
                                        </span>
                                    </div>
                                </div>
                            )}
                            
                            {/* Plan Header */}
                            <div className="relative z-10 mb-6 mt-2">
                                <div className="bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-500/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/40">
                                    <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
                                        {t(plan.nameKey)}
                                    </h3>
                                </div>
                            </div>
                            
                            {/* Price Display */}
                            <div className="relative z-10 mb-6">
                                <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/25 group-hover:bg-white/20 transition-all duration-300">
                                    {discountApplied && (
                                        <div className="flex items-center justify-center gap-2 mb-2">
                                            <span className="text-lg text-gray-400 line-through">€{plan.price.toFixed(2)}</span>
                                            <div className="bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold animate-bounce">
                                                SAVE {appliedDiscounts[plan.id]}%
                                            </div>
                                        </div>
                                    )}
                                    <div className="flex items-baseline justify-center gap-1 mb-2">
                                        <span className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
                                            €{finalPrice.toFixed(0)}
                                        </span>
                                        <span className="text-lg text-[var(--text-secondary)]">.{(finalPrice % 1).toFixed(2).slice(2)}</span>
                                    </div>
                                    <p className="text-sm text-[var(--text-secondary)] font-semibold text-center">/ {t(plan.intervalKey)}</p>
                                    {plan.priceNoteKey && (
                                        <div className="mt-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-xl px-3 py-2 border border-purple-300/30">
                                            <p className="text-xs font-bold text-purple-700 text-center">{t(plan.priceNoteKey)}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            {/* Features List */}
                            <div className="relative z-10 flex-grow mb-6">
                                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/20 group-hover:bg-white/15 transition-all duration-300">
                                    <h4 className="text-lg font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                                        Funkcje
                                    </h4>
                                    <ul className="space-y-3">
                                        {plan.features.map((feature, index) => (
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

                        <div className="mt-6 space-y-2">
                             <label className="text-xs font-semibold text-gray-300">{t('discount_code')}</label>
                            {discountApplied ? (
                                <div className="flex justify-between items-center">
                                    <p className="text-green-400 font-bold text-sm">{discountCodes[plan.id]?.toUpperCase()}</p>
                                    <button onClick={() => removeDiscount(plan.id)} className="text-xs text-red-400 hover:underline">{t('remove')}</button>
                                </div>
                            ) : (
                                <div className="flex gap-2">
                                    <input type="text" placeholder={t('enter_discount_code')} value={discountCodes[plan.id] || ''} onChange={e => handleCodeChange(plan.id, e.target.value)} className="w-full bg-black/30 border border-white/20 rounded-md py-1 px-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[var(--primary)]" />
                                    <button onClick={() => applyDiscount(plan.id)} className="px-3 py-1 text-xs font-bold bg-white/20 rounded-md hover:bg-white/30">{t('apply')}</button>
                                </div>
                            )}
                            {promoMessages[plan.id] && <p className={`text-xs ${promoMessages[plan.id]?.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>{t(promoMessages[plan.id]!.textKey)}</p>}
                        </div>

                        <button onClick={() => onSubscribe(plan.id, finalPrice)} disabled={isLoading} className={`w-full mt-6 py-2.5 text-sm font-bold rounded-lg transition-colors ${plan.isPopular ? 'bg-[var(--primary)] text-[var(--primary-text)] hover:opacity-90' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                           {isLoading ? t('loading') : t('subscribe')}
                        </button>
                    </div>
                )})}
            </div>
        </div>
    );
};


const BillingHistory: React.FC<{ businessId: number }> = ({ businessId }) => {
    const { t } = useTranslation();
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    
    useEffect(() => {
        api.fetchInvoices(businessId).then(setInvoices);
    }, [businessId]);

    const statusStyles = {
        paid: 'bg-green-500/20 text-green-300',
        open: 'bg-yellow-500/20 text-yellow-300',
        failed: 'bg-red-500/20 text-red-300',
    };

    return (
        <div>
            <h2 className="text-xl font-bold text-[var(--text-primary)] mb-4">{t('billing_history')}</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-[var(--text-muted)] uppercase border-b glass-card-divider">
                        <tr>
                            <th scope="col" className="px-4 py-3">{t('invoice_date')}</th>
                            <th scope="col" className="px-4 py-3">{t('invoice_amount')}</th>
                            <th scope="col" className="px-4 py-3">{t('invoice_status')}</th>
                            <th scope="col" className="px-4 py-3 text-right">{t('invoice')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invoices.map(invoice => (
                            <tr key={invoice.id} className="border-b glass-card-divider">
                                <td className="px-4 py-3 font-medium text-[var(--text-primary)]">{new Date(invoice.date).toLocaleDateString()}</td>
                                <td className="px-4 py-3 text-[var(--text-secondary)]">€{invoice.amount.toFixed(2)}</td>
                                <td className="px-4 py-3"><span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusStyles[invoice.status]}`}>{t(`status_${invoice.status}`)}</span></td>
                                <td className="px-4 py-3 text-right">
                                    <a href={invoice.pdfUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-[var(--primary)] hover:underline flex items-center justify-end gap-1"><DocumentArrowDownIcon className="w-4 h-4"/>{t('invoice_download')}</a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// --- Main Page Component ---

const AccountPage: React.FC = () => {
    const { t } = useTranslation();
    const { user, navigate, setPendingPlanId } = useStore();
    const [business, setBusiness] = useState<Business | null>(null);
    const [status, setStatus] = useState(FetchStatus.Idle);
    const [pageIsLoading, setPageIsLoading] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);

    const fetchBusiness = useCallback(async () => {
        if (user?.id) {
            setStatus(FetchStatus.Loading);
            try {
                const fetchedBusiness = await api.fetchBusinessByOwnerId(user.id);
                setBusiness(fetchedBusiness);
                setStatus(FetchStatus.Success);
            } catch (e) {
                setStatus(FetchStatus.Error);
            }
        }
    }, [user?.id]);

    useEffect(() => { fetchBusiness(); }, [fetchBusiness]);

    const handleSubscribe = async (planId: string, finalPrice: number) => {
        if (!business) return;
        setPageIsLoading(true);
        try {
            await api.createCheckoutSession(business.id, planId);
            setPendingPlanId(planId);
            navigate(Page.SubscriptionSuccess, business.id);
        } catch (error) {
            console.error("Failed to create checkout session", error);
            setPageIsLoading(false);
        }
    };

    const handleCancelSubscription = async () => {
        if (!business) return;
        setPageIsLoading(true);
        try {
            const updatedBusiness = await api.cancelSubscription(business.id);
            setBusiness(updatedBusiness);
        } catch (error) {
            console.error("Failed to cancel subscription", error);
        } finally {
            setPageIsLoading(false);
            setShowCancelModal(false);
        }
    };

    if (status === FetchStatus.Loading || status === FetchStatus.Idle) {
        return <BusinessProfileSkeleton />;
    }
    
    if (!business) {
        return <div className="text-center text-[var(--text-secondary)] py-10">Could not load business information.</div>;
    }

    const { subscriptionStatus, planId, subscriptionExpiresAt } = business;
    const isInactive = ['inactive', 'expired', 'canceled'].includes(subscriptionStatus);
    const plan = MOCK_PLANS.find(p => p.id === planId);

    return (
        <div className="flex-grow">
            {/* Ultra Modern Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-purple-600/10 via-blue-600/10 to-pink-500/10 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <header className="text-center mb-16">
                        {/* Live Badge Frame */}
                        <div className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md rounded-full px-6 py-3 mb-6 border-2 border-white/30 shadow-xl">
                            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-sm font-semibold text-[var(--text-secondary)]">Konto Live</span>
                        </div>
                        
                        {/* Main Title Frame */}
                        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 mb-6 border-2 border-white/20 shadow-2xl">
                            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                                Konto & Rozliczenia
                            </h1>
                        </div>
                        
                        {/* Subtitle Frame */}
                        <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-6 border border-white/25 shadow-lg max-w-4xl mx-auto">
                            <p className="text-xl text-[var(--text-secondary)] leading-relaxed">
                                Zarządzaj swoim profilem i subskrypcją - {t(business.nameKey)}
                            </p>
                        </div>
                    </header>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-20 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-50/30 to-pink-50/30 border-t border-b border-white/20"></div>
                
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-6xl mx-auto">

                        {/* Payment Failed Alert */}
                        {subscriptionStatus === 'past_due' && (
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-red-400/60 shadow-2xl mb-8">
                                <div className="bg-gradient-to-r from-red-500/20 to-pink-500/20 backdrop-blur-md rounded-2xl p-6 border border-red-400/30">
                                    <div className="flex flex-col sm:flex-row items-center gap-6">
                                        <div className="bg-red-500/20 rounded-full p-4">
                                            <InformationCircleIcon className="w-12 h-12 text-red-400" />
                                        </div>
                                        <div className="flex-grow text-center sm:text-left">
                                            <h3 className="text-2xl font-bold text-red-300 mb-2">{t('payment_failed_title')}</h3>
                                            <p className="text-red-200 leading-relaxed">{t('payment_failed_text')}</p>
                                        </div>
                                        <button 
                                            onClick={() => alert('Redirecting to update payment method...')} 
                                            className="bg-gradient-to-r from-red-600 to-pink-600 text-white font-bold px-8 py-4 rounded-2xl hover:from-red-700 hover:to-pink-700 transition-all duration-300 hover:scale-105 shadow-lg flex-shrink-0"
                                        >
                                            <span className="flex items-center gap-2">
                                                💳 {t('update_payment_method')}
                                            </span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                
                        {isInactive ? (
                            <>
                                <PlanSelector onSubscribe={handleSubscribe} isLoading={pageIsLoading} />
                                
                                {/* Modern Payment Method Section */}
                                <div className="mt-16">
                                    <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl max-w-2xl mx-auto">
                                        <div className="text-center mb-8">
                                            <div className="bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-500/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/40 mb-6">
                                                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
                                                    💳 {t('payment_method')}
                                                </h2>
                                            </div>
                                            <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-8">
                                                {t('secure_payments_info')}
                                            </p>
                                            <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/25">
                                                <PaymentFlipCard />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        ) : (
                            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/20 shadow-2xl">
                                {/* Subscription Status Section */}
                                <div className="mb-8">
                                    <div className="bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-pink-500/20 backdrop-blur-md rounded-2xl px-6 py-4 border border-white/40 mb-6">
                                        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent text-center">
                                            ✨ {t('subscription_status')}
                                        </h2>
                                    </div>
                                    <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/25">
                                        <StatusCard status={subscriptionStatus} expiryDate={subscriptionExpiresAt} />
                                    </div>
                                </div>

                                {/* Plan & Payment Info Grid */}
                                {plan && (
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                                        {/* Current Plan Card */}
                                        <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/25">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                                                <span className="text-2xl">📦</span>
                                                {t('current_plan')}
                                            </h3>
                                            <div className="bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-pink-500/20 backdrop-blur-sm rounded-2xl p-4 border border-white/25">
                                                <p className="text-lg font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-pink-500 bg-clip-text text-transparent">
                                                    {t(plan.nameKey)}
                                                </p>
                                                <p className="text-2xl font-extrabold text-[var(--text-primary)] mt-2">
                                                    €{plan.price}
                                                    <span className="text-sm font-medium text-[var(--text-secondary)])">/{t(plan.intervalKey)}</span>
                                                </p>
                                            </div>
                                        </div>

                                        {/* Payment Method Card */}
                                        <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/25">
                                            <h3 className="text-xl font-bold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                                                <span className="text-2xl">💳</span>
                                                {t('payment_method')}
                                            </h3>
                                            <div className="bg-gradient-to-r from-blue-500/20 via-pink-500/20 to-purple-500/20 backdrop-blur-sm rounded-2xl p-4 border border-white/25">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex-shrink-0">
                                                        <PaymentFlipCard />
                                                    </div>
                                                    <div className="flex-grow">
                                                        <p className="font-bold text-[var(--text-primary)]">💳 Visa **** 4242</p>
                                                        <p className="text-sm text-[var(--text-secondary)] mt-1">
                                                            {t('next_billing_date')}: {subscriptionExpiresAt ? new Date(subscriptionExpiresAt).toLocaleDateString() : 'N/A'}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Action Buttons */}
                                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                                    <button 
                                        onClick={() => alert('Redirecting to Stripe Customer Portal...')} 
                                        className="flex-1 bg-gradient-to-r from-purple-600/80 via-blue-600/80 to-pink-500/80 hover:from-purple-600 hover:via-blue-600 hover:to-pink-500 text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg"
                                    >
                                        <span className="flex items-center justify-center gap-2">
                                            <span>⚙️</span>
                                            {t('manage_subscription')}
                                            <span>→</span>
                                        </span>
                                    </button>
                                    <button 
                                        onClick={() => setShowCancelModal(true)} 
                                        className="flex-1 bg-white/20 hover:bg-red-500/20 text-[var(--text-primary)] hover:text-red-300 font-bold py-4 px-6 rounded-2xl border-2 border-white/30 hover:border-red-400/50 transition-all duration-300 hover:scale-105 shadow-lg"
                                    >
                                        <span className="flex items-center justify-center gap-2">
                                            <span>❌</span>
                                            {t('cancel_subscription')}
                                        </span>
                                    </button>
                                </div>

                                {/* Billing History */}
                                <div className="bg-white/15 backdrop-blur-md rounded-3xl p-6 border border-white/25">
                                    <BillingHistory businessId={business.id} />
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </section>

            {/* Modern Cancel Modal */}
            {showCancelModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white/10 backdrop-blur-xl rounded-3xl shadow-2xl p-8 max-w-md w-full border-2 border-white/20">
                        <div className="text-center">
                            <div className="bg-red-500/20 rounded-full p-4 w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                                <span className="text-2xl">❌</span>
                            </div>
                            <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-4">
                                {t('cancellation_confirm_title')}
                            </h2>
                            <p className="text-[var(--text-secondary)] leading-relaxed mb-8">
                                {t('cancellation_confirm_text')}
                            </p>
                            <div className="flex gap-4">
                                <button 
                                    onClick={() => setShowCancelModal(false)} 
                                    className="flex-1 bg-white/20 hover:bg-white/30 text-[var(--text-primary)] font-bold py-3 px-6 rounded-2xl border-2 border-white/30 transition-all duration-300 hover:scale-105"
                                >
                                    {t('back')}
                                </button>
                                <button 
                                    onClick={handleCancelSubscription} 
                                    disabled={pageIsLoading} 
                                    className="flex-1 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 text-white font-bold py-3 px-6 rounded-2xl transition-all duration-300 hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {pageIsLoading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            {t('loading')}
                                        </span>
                                    ) : (
                                        t('confirm_cancellation')
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AccountPage;