import React, { lazy, Suspense } from 'react';

/**
 * 🚀 Enhanced Lazy Loading with Error Handling
 * Provides optimized code splitting for better performance
 */

// 📱 Page Components with Lazy Loading
export const LazyHomePage = lazy(() => import('../pages/HomePage'));
export const LazyBusinessesPage = lazy(() => import('../pages/BusinessesPage'));
export const LazyJobsPage = lazy(() => import('../pages/JobsPage'));
export const LazyRealEstatePage = lazy(() => import('../pages/RealEstatePage'));
export const LazyAuthPage = lazy(() => import('../pages/AuthPage'));
export const LazyAccountPage = lazy(() => import('../pages/AccountPage'));
export const LazyDashboardPage = lazy(() => import('../pages/DashboardPage'));
export const LazySettingsPage = lazy(() => import('../pages/SettingsPage'));
export const LazySupportPage = lazy(() => import('../pages/SupportPage'));
export const LazyBusinessProfilePage = lazy(() => import('../pages/BusinessProfilePage'));
export const LazyFreelancerProfilePage = lazy(() => import('../pages/FreelancerProfilePage'));
export const LazyRegistrationSuccessPage = lazy(() => import('../pages/RegistrationSuccessPage'));

// 🎨 Loading Spinner Component for Suspense
const LoadingSpinner: React.FC = () => (
  <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-purple-900 flex items-center justify-center">
    <div className="text-center">
      <div className="relative">
        <div className="w-16 h-16 border-4 border-white/20 rounded-full"></div>
        <div className="absolute top-0 left-0 w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-white/80 mt-4 text-sm">Loading...</p>
    </div>
  </div>
);

// 🎯 Optimized Suspense Wrapper
interface LazyWrapperProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export const LazyWrapper: React.FC<LazyWrapperProps> = ({ 
  children, 
  fallback = <LoadingSpinner /> 
}) => (
  <Suspense fallback={fallback}>
    {children}
  </Suspense>
);

// 🔄 Retry mechanism for failed lazy loads
export const retryLazyLoad = (fn: () => Promise<any>, retriesLeft = 5, interval = 1000): Promise<any> => {
  return new Promise((resolve, reject) => {
    fn()
      .then(resolve)
      .catch((error) => {
        setTimeout(() => {
          if (retriesLeft === 1) {
            reject(error);
            return;
          }
          
          retryLazyLoad(fn, retriesLeft - 1, interval).then(resolve, reject);
        }, interval);
      });
  });
};

// 🎨 Advanced Loading States
export const SkeletonLoader: React.FC<{ type?: 'page' | 'card' | 'list' }> = ({ type = 'page' }) => {
  const baseClasses = "animate-pulse bg-white/10 rounded-lg";
  
  switch (type) {
    case 'card':
      return (
        <div className="p-4 space-y-3">
          <div className={`${baseClasses} h-4 w-3/4`}></div>
          <div className={`${baseClasses} h-3 w-1/2`}></div>
          <div className={`${baseClasses} h-32`}></div>
        </div>
      );
    
    case 'list':
      return (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`${baseClasses} h-12`}></div>
          ))}
        </div>
      );
    
    default:
      return (
        <div className="min-h-screen p-6 space-y-6">
          <div className={`${baseClasses} h-8 w-1/3`}></div>
          <div className={`${baseClasses} h-64`}></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={`${baseClasses} h-48`}></div>
            ))}
          </div>
        </div>
      );
  }
};