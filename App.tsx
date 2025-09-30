import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './components/LanguageSwitcher';
import { Page } from './types';
import HomePage from './pages/HomePage';
import DiscoverPage from './pages/DiscoverPage';
import DealsPage from './pages/DealsPage';
import BusinessesPage from './pages/BusinessesPage';
import RealEstatePage from './pages/RealEstatePage';
import PropertyListingPage from './pages/PropertyListingPage';
import BusinessProfilePage from './pages/BusinessProfilePage';
import AuthPage from './pages/AuthPage';
import AddAdPage from './pages/AddAdPage';
import LiveStreamPage from './pages/LiveStreamPage';
import SettingsPage from './pages/SettingsPage';
import SavedPage from './pages/SavedPage';
import JobsPage from './pages/JobsPage';
import FreelancerProfilePage from './pages/FreelancerProfilePage';
import WallPage from './pages/WallPage';
import AccountPage from './pages/AccountPage';
import StarterPlanPage from './pages/SubscriptionSuccessPage';
import AnalyticsPage from './pages/DashboardPage';
import ReviewsPage from './pages/ReviewsPage';
import SupportPage from './pages/SupportPage';
import StrategyPage from './pages/NorbsServicePage';
import PricingPage from './pages/RegistrationSuccessPage';
import EditFreelancerCVPage from './pages/EditFreelancerCVPage';
import { UserIcon, Bars3Icon, XMarkIcon, ChevronDownIcon } from './components/icons/Icons';
import { useStore } from './store';
import LoadingBar from './components/common/LoadingBar';
import Toast from './components/common/Toast';
import Sidebar from './components/Sidebar';
import { ThemeProvider, ThemeToggle } from './hooks/useTheme';
import { usePerformanceMonitor } from './hooks/usePerformance';

// 🚀 Skip Navigation Link for Accessibility
const SkipLink: React.FC = () => (
  <a 
    href="#main-content"
    className="skip-link"
    aria-label="Skip to main content"
  >
    Skip to main content
  </a>
);


const Logo: React.FC = () => (
    <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg transition-transform hover:scale-110 overflow-hidden">
            <img 
                src="/images/logo strony .jpg" 
                alt="Tik in de buurt Logo" 
                className="w-full h-full object-contain"
            />
        </div>
        <div>
            <h1 className="text-lg sm:text-xl font-bold tracking-wide text-[var(--text-primary)] leading-tight whitespace-nowrap bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Tik in de buurt
            </h1>
            <p className="text-xs text-[var(--text-muted)] font-medium">Moderne Gemeenschap</p>
        </div>
    </div>
);

const NavLink: React.FC<{ page: Page, children: React.ReactNode, className?: string, onClick?: () => void }> = ({ page, children, className = '', onClick }) => {
    const { currentPage, navigate } = useStore();
    const isActive = currentPage === page;
    
    const handleClick = () => {
        navigate(page);
        if (onClick) onClick();
    };

    return (
        <button
            onClick={handleClick}
            className={`px-4 py-3 text-sm font-semibold transition-all duration-300 relative whitespace-nowrap rounded-xl ${
                isActive 
                    ? 'text-white bg-gradient-to-r from-purple-500 to-blue-500 shadow-lg transform scale-105' 
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/10 hover:scale-105'
            } ${className}`}
        >
            {children}
            {isActive && (
                <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 opacity-20 animate-pulse"></span>
            )}
        </button>
    );
};

const GuideDropdown: React.FC<{ closeMobileNav: () => void }> = ({ closeMobileNav }) => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const { navigate, currentPage } = useStore();

    const guidePages = [
        { page: Page.Strategy, label: t('strategy') },
        { page: Page.Analytics, label: t('analytics') },
        { page: Page.Businesses, label: t('businesses') },
        { page: Page.Pricing, label: t('pricing') },
        { page: Page.Support, label: t('support') },
        { page: Page.StarterPlan, label: t('starter_plan') },
    ];
    
    const isActive = guidePages.some(p => p.page === currentPage);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLinkClick = (page: Page) => {
        navigate(page);
        setIsOpen(false);
        closeMobileNav();
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`flex items-center gap-1 px-3 py-2 text-sm font-bold transition-colors duration-300 relative whitespace-nowrap ${
                    isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
            >
                {t('guide')}
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                 {isActive && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-[var(--text-primary)]"></span>}
            </button>
            {isOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-56 origin-top-right bg-[var(--background-alt)] border border-[var(--border-color)] rounded-md shadow-lg z-[90] md:right-0 md:left-auto md:translate-x-0">
                    <div className="py-1">
                        {guidePages.map(item => (
                             <a
                                key={item.page}
                                href="#"
                                onClick={(e) => { e.preventDefault(); handleLinkClick(item.page); }}
                                className="block px-4 py-2 text-sm text-[var(--text-secondary)] hover:bg-[var(--border-color-alt)] hover:text-[var(--text-primary)]"
                            >
                                {item.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};


const Header: React.FC = () => {
  const { t } = useTranslation();
  const { user, navigate } = useStore();
  const [isMobileNavOpen, setMobileNavOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const navItems = [
    { page: Page.Home, label: t('home') },
    { page: Page.Discover, label: t('discover') },
    { page: Page.Businesses, label: t('businesses') },
    { page: Page.Deals, label: t('deals') },
    { page: Page.LiveStream, label: t('live') },
    { page: Page.Wall, label: t('wall') },
    { page: Page.Jobs, label: t('jobs') },
    { page: Page.RealEstate, label: t('real_estate') },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/20 backdrop-blur-xl border-b border-white/20 shadow-xl">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 py-2">
            
            <div className="flex items-center">
               {user && (
                 <button 
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                    className="mr-2 p-2 rounded-full hover:bg-white/10 lg:hidden"
                    aria-label="Otwórz menu boczne"
                 >
                    <Bars3Icon className="w-6 h-6"/>
                 </button>
               )}
              <Logo />
            </div>
            
            <div className="hidden lg:flex flex-grow items-center justify-center">
              <nav className="flex items-center space-x-1">
                {navItems.map(item => (
                  <NavLink key={item.page} page={item.page}>{item.label}</NavLink>
                ))}
                <GuideDropdown closeMobileNav={() => {}}/>
              </nav>
            </div>

            <div className="flex items-center justify-end">
              <div className="flex items-center space-x-1 sm:space-x-2">
                <ThemeToggle size="sm" />
                <LanguageSwitcher />
                
                <button
                    onClick={() => setMobileNavOpen(!isMobileNavOpen)}
                    className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                    aria-label={t('menu')}
                >
                    <Bars3Icon className="w-6 h-6" />
                </button>

                <div className="hidden lg:flex items-center">
                    {user ? (
                         <button 
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)} 
                            className="ml-4 w-12 h-12 flex items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 text-white shadow-lg hover:scale-110 transition-all duration-300"
                            aria-label="Otwórz profil użytkownika"
                         >
                            <UserIcon className="w-6 h-6" />
                         </button>
                    ) : (
                         <button
                            onClick={() => navigate(Page.Auth)}
                            className="ml-2 px-6 py-3 text-sm font-bold text-white bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-lg"
                        >
                            <UserIcon className="w-4 h-4" />
                            <span>{t('login')} / {t('get_started')}</span>
                        </button>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      {/* Mobile Navigation Panel */}
      <div className={`fixed inset-0 z-[100] bg-[var(--background)]/95 backdrop-blur-md lg:hidden transition-transform duration-300 ease-in-out ${isMobileNavOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center p-4 border-b border-[var(--border-color)]">
            <Logo />
            <button 
                onClick={() => setMobileNavOpen(false)} 
                className="p-2"
                aria-label="Zamknij menu nawigacji"
            >
                <XMarkIcon className="w-6 h-6 text-[var(--text-secondary)]" />
            </button>
        </div>
        <nav className="flex flex-col items-center justify-center h-full -mt-16 text-center">
            {navItems.map(item => (
                <NavLink key={item.page} page={item.page} className="text-2xl font-bold py-3" onClick={() => setMobileNavOpen(false)}>
                    {item.label}
                </NavLink>
            ))}
            <GuideDropdown closeMobileNav={() => setMobileNavOpen(false)}/>
             <div className="mt-8">
                {user ? (
                    <button onClick={() => { setIsSidebarOpen(true); setMobileNavOpen(false); }} className="px-8 py-3 text-lg font-bold text-white bg-white/10 rounded-full flex items-center gap-2">
                         <UserIcon className="w-5 h-5" />
                         <span>{t('my_account')}</span>
                    </button>
                ) : (
                    <button onClick={() => { navigate(Page.Auth); setMobileNavOpen(false); }} className="px-8 py-3 text-lg font-bold text-[var(--primary-text)] bg-[var(--primary)] rounded-full flex items-center gap-2">
                        <UserIcon className="w-5 h-5" />
                        <span>{t('login')}</span>
                    </button>
                )}
            </div>
        </nav>
      </div>
    </>
  );
};

const App: React.FC = () => {
  const { currentPage, activeBusinessId, activePropertyId, activeFreelancerId, user } = useStore();
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const previousPage = React.useRef(currentPage);
  const mainRef = useRef<HTMLElement>(null);
  
  // 🚀 Performance Monitoring
  const { performanceScore, recommendations } = usePerformanceMonitor();
  
  // 🐞 Development Performance Logging
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`🎯 Performance Score: ${performanceScore}/100`);
      if (recommendations.length > 0) {
        console.log('💡 Recommendations:', recommendations);
      }
    }
  }, [performanceScore, recommendations]);

  useEffect(() => {
    if (user && mainRef.current) {
        mainRef.current.classList.add('main-with-sidebar');
    } else if (mainRef.current) {
        mainRef.current.classList.remove('main-with-sidebar');
    }
  }, [user]);

  useEffect(() => {
    if (previousPage.current !== currentPage) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setIsTransitioning(false);
        previousPage.current = currentPage;
      }, 300); // Animation duration
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
        // --- Public / Info Site ---
        case Page.Home: return <HomePage />;
        case Page.Discover: return <DiscoverPage />;
        case Page.Businesses: return <BusinessesPage />;
        case Page.Deals: return <DealsPage />;
        case Page.RealEstate: return <RealEstatePage />;
        case Page.Jobs: return <JobsPage />;
        case Page.Wall: return <WallPage />;
        case Page.LiveStream: return <LiveStreamPage />;
        case Page.Auth: return <AuthPage />;
        
        // --- Detail Pages ---
        case Page.BusinessProfile:
            return activeBusinessId ? <BusinessProfilePage businessId={activeBusinessId} /> : <BusinessesPage />;
        case Page.PropertyListing:
            return activePropertyId ? <PropertyListingPage propertyId={activePropertyId} /> : <RealEstatePage />;
        case Page.FreelancerProfile:
            return activeFreelancerId ? <FreelancerProfilePage freelancerId={activeFreelancerId} /> : <JobsPage />;
            
        // --- User/Business Specific Pages ---
        case Page.AddAd:
            return user ? <AddAdPage /> : <AuthPage />;
        case Page.Settings:
            return user ? <SettingsPage /> : <AuthPage />;
        case Page.Saved:
            return user ? <SavedPage /> : <AuthPage />;
        case Page.Account:
             return user?.businessId ? <AccountPage /> : <AuthPage />;
        case Page.Dashboard:
            return user?.businessId ? <AnalyticsPage /> : <AuthPage />;
        case Page.Reviews:
             return user?.businessId ? <ReviewsPage businessId={user.businessId} /> : <AuthPage />;
        case Page.EditFreelancerCV:
             return user?.freelancerId ? <EditFreelancerCVPage freelancerId={user.freelancerId} /> : <AuthPage />;
        
        // --- Guide Pages ---
        case Page.Strategy: return <StrategyPage />;
        case Page.Analytics: return <AnalyticsPage />; // Re-using for guide
        case Page.Pricing: return <PricingPage />;
        case Page.Support: return <SupportPage />;
        case Page.StarterPlan: return <StarterPlanPage />;

        default: return <HomePage />;
    }
  };

  return (
    <ThemeProvider>
      <SkipLink />
      <div className="animated-dots-bg" aria-hidden="true" />
      <LoadingBar />
      <Toast />
      <div className="min-h-screen flex flex-col bg-transparent relative">
        <Header />
        <main 
          id="main-content"
          ref={mainRef} 
          className={`flex-grow pt-16 flex flex-col transition-all duration-300 ease-in-out ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
          role="main"
          aria-live="polite"
          aria-label="Główna treść strony"
        >
          {renderPage()}
        </main>
      </div>
    </ThemeProvider>
  );
};

export default App;