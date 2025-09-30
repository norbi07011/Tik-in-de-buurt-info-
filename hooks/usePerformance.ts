import { useState, useEffect, useCallback, useRef } from 'react';
import React from 'react';

/**
 * 🚀 Advanced Performance Monitoring Hook
 * Provides real-time performance metrics and optimization strategies
 */

interface PerformanceMetrics {
  loadTime: number;
  renderTime: number;
  memoryUsage: number;
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
}

interface PerformanceOptions {
  enableMonitoring?: boolean;
  throttleMs?: number;
  reportingThreshold?: number;
}

export const usePerformanceMonitor = (options: PerformanceOptions = {}) => {
  const {
    enableMonitoring = true,
    throttleMs = 1000,
    reportingThreshold = 100
  } = options;

  const [metrics, setMetrics] = useState<Partial<PerformanceMetrics>>({});
  const [isOptimized, setIsOptimized] = useState(true);
  const lastReportTime = useRef(0);
  const observer = useRef<PerformanceObserver | null>(null);

  // 📊 Performance Observer for Web Vitals
  useEffect(() => {
    if (!enableMonitoring || typeof window === 'undefined') return;

    try {
      // Observe performance entries
      observer.current = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        
        entries.forEach((entry) => {
          const now = Date.now();
          if (now - lastReportTime.current < throttleMs) return;
          
          switch (entry.entryType) {
            case 'largest-contentful-paint':
              setMetrics(prev => ({ ...prev, lcp: entry.startTime }));
              break;
            case 'first-input':
              setMetrics(prev => ({ ...prev, fid: (entry as any).processingStart - entry.startTime }));
              break;
            case 'layout-shift':
              if (!(entry as any).hadRecentInput) {
                setMetrics(prev => ({ 
                  ...prev, 
                  cls: (prev.cls || 0) + (entry as any).value 
                }));
              }
              break;
            case 'paint':
              if (entry.name === 'first-contentful-paint') {
                setMetrics(prev => ({ ...prev, fcp: entry.startTime }));
              }
              break;
          }
          
          lastReportTime.current = now;
        });
      });

      // Start observing
      observer.current.observe({ 
        entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift', 'paint'] 
      });

    } catch (error) {
      console.warn('Performance Observer not supported:', error);
    }

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [enableMonitoring, throttleMs]);

  // 🔍 Memory Usage Monitoring
  const measureMemoryUsage = useCallback(() => {
    if (typeof window !== 'undefined' && 'performance' in window && 'memory' in (performance as any)) {
      const memory = (performance as any).memory;
      return {
        used: memory.usedJSHeapSize,
        total: memory.totalJSHeapSize,
        limit: memory.jsHeapSizeLimit
      };
    }
    return null;
  }, []);

  // ⚡ Render Time Measurement
  const measureRenderTime = useCallback((componentName: string, startTime: number) => {
    const endTime = performance.now();
    const renderTime = endTime - startTime;
    
    setMetrics(prev => ({ ...prev, renderTime }));
    
    if (renderTime > reportingThreshold) {
      console.warn(`⚠️ Slow render detected: ${componentName} took ${renderTime.toFixed(2)}ms`);
      setIsOptimized(false);
    }
    
    return renderTime;
  }, [reportingThreshold]);

  // 🎯 Component Performance Wrapper Hook
  const withPerformanceTracking = useCallback((componentName: string) => {
    const startTime = performance.now();
    
    useEffect(() => {
      measureRenderTime(componentName, startTime);
    }, [componentName, startTime]);
    
    return startTime;
  }, [measureRenderTime]);

  // 📈 Performance Score Calculation
  const getPerformanceScore = useCallback(() => {
    const { fcp = 0, lcp = 0, fid = 0, cls = 0 } = metrics;
    
    // Google's Web Vitals thresholds
    const fcpScore = fcp <= 1800 ? 100 : fcp <= 3000 ? 50 : 0;
    const lcpScore = lcp <= 2500 ? 100 : lcp <= 4000 ? 50 : 0;
    const fidScore = fid <= 100 ? 100 : fid <= 300 ? 50 : 0;
    const clsScore = cls <= 0.1 ? 100 : cls <= 0.25 ? 50 : 0;
    
    return Math.round((fcpScore + lcpScore + fidScore + clsScore) / 4);
  }, [metrics]);

  // 💡 Performance Recommendations
  const getRecommendations = useCallback(() => {
    const recommendations: string[] = [];
    const { fcp = 0, lcp = 0, fid = 0, cls = 0, renderTime = 0 } = metrics;
    
    if (fcp > 1800) recommendations.push('🎨 Optimize First Contentful Paint - consider code splitting');
    if (lcp > 2500) recommendations.push('🖼️ Optimize Largest Contentful Paint - optimize images/fonts');
    if (fid > 100) recommendations.push('⚡ Optimize First Input Delay - reduce JavaScript execution time');
    if (cls > 0.1) recommendations.push('📐 Optimize Cumulative Layout Shift - add size attributes to media');
    if (renderTime > 16) recommendations.push('🔄 Optimize render performance - use React.memo() and useMemo()');
    
    const memory = measureMemoryUsage();
    if (memory && memory.used / memory.total > 0.8) {
      recommendations.push('🧠 High memory usage detected - check for memory leaks');
    }
    
    return recommendations;
  }, [metrics, measureMemoryUsage]);

  // 🚀 Performance Optimization Utilities
  const optimizationUtils = {
    // Debounce function for expensive operations
    debounce: <T extends (...args: any[]) => any>(func: T, wait: number) => {
      let timeout: NodeJS.Timeout;
      return (...args: Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), wait);
      };
    },
    
    // Throttle function for frequent events
    throttle: <T extends (...args: any[]) => any>(func: T, limit: number) => {
      let inThrottle: boolean;
      return (...args: Parameters<T>) => {
        if (!inThrottle) {
          func(...args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    },
    
    // Lazy load images
    lazyLoadImage: (src: string) => {
      return new Promise<string>((resolve) => {
        const img = new Image();
        img.onload = () => resolve(src);
        img.src = src;
      });
    },
    
    // Preload critical resources
    preloadResource: (href: string, as: string) => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = href;
      link.as = as;
      document.head.appendChild(link);
    }
  };

  return {
    metrics,
    isOptimized,
    performanceScore: getPerformanceScore(),
    recommendations: getRecommendations(),
    measureMemoryUsage,
    measureRenderTime,
    withPerformanceTracking,
    optimizationUtils
  };
};

/**
 * 🎯 Component-specific Performance Hook
 */
export const useComponentPerformance = (componentName: string) => {
  const startTime = useRef(performance.now());
  const [renderCount, setRenderCount] = useState(0);
  const [averageRenderTime, setAverageRenderTime] = useState(0);
  
  useEffect(() => {
    const endTime = performance.now();
    const renderTime = endTime - startTime.current;
    
    setRenderCount(prev => prev + 1);
    setAverageRenderTime(prev => (prev * (renderCount - 1) + renderTime) / renderCount);
    
    if (renderTime > 16) { // 60fps threshold
      console.warn(`🐌 Slow render: ${componentName} took ${renderTime.toFixed(2)}ms`);
    }
    
    startTime.current = performance.now();
  });
  
  return {
    renderCount,
    averageRenderTime,
    isPerformant: averageRenderTime <= 16
  };
};

/**
 * 🔄 Virtual Scrolling Hook for Large Lists
 */
export const useVirtualScrolling = <T>(
  items: T[],
  itemHeight: number,
  containerHeight: number
) => {
  const [scrollTop, setScrollTop] = useState(0);
  
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(
    startIndex + Math.ceil(containerHeight / itemHeight) + 1,
    items.length
  );
  
  const visibleItems = items.slice(startIndex, endIndex);
  const totalHeight = items.length * itemHeight;
  const offsetY = startIndex * itemHeight;
  
  return {
    visibleItems,
    totalHeight,
    offsetY,
    startIndex,
    endIndex,
    onScroll: (e: React.UIEvent<HTMLDivElement>) => {
      setScrollTop(e.currentTarget.scrollTop);
    }
  };
};