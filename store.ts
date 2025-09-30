
import { create } from 'zustand';
import { Page, User } from './types';

interface AppState {
    // Navigation
    currentPage: Page;
    activeBusinessId?: number;
    activePropertyId?: number;
    activeFreelancerId?: number;
    navigate: (page: Page, id?: number) => void;

    // User Session
    user: User | null;
    token: string | null;
    login: (user: User, token: string) => void;
    logout: () => void;
    
    // Saved Items
    savedAdIds: number[];
    savedBusinessIds: number[];
    savedPropertyIds: number[];
    toggleSaveAd: (id: number) => void;
    toggleSaveBusiness: (id: number) => void;
    toggleSaveProperty: (id: number) => void;

    // Global UI State
    fetchCount: number;
    isFetching: boolean;
    startFetching: () => void;
    stopFetching: () => void;
    
    toast: { message: string; type: 'success' | 'error' } | null;
    showToast: (message: string, type: 'success' | 'error') => void;
    hideToast: () => void;
    
    // For subscription flow
    pendingPlanId: string | null;
    setPendingPlanId: (planId: string | null) => void;
}

// Helper to get initial state from localStorage
const getInitialState = () => {
    try {
        const savedAdIds = JSON.parse(localStorage.getItem('savedAdIds') || '[]');
        const savedBusinessIds = JSON.parse(localStorage.getItem('savedBusinessIds') || '[]');
        const savedPropertyIds = JSON.parse(localStorage.getItem('savedPropertyIds') || '[]');
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        const token = localStorage.getItem('token');
        return { savedAdIds, savedBusinessIds, savedPropertyIds, user, token };
    } catch (error) {
        console.error("Failed to parse state from localStorage", error);
    }
    return { 
        savedAdIds: [], 
        savedBusinessIds: [],
        savedPropertyIds: [],
        user: null, 
        token: null 
    };
};


export const useStore = create<AppState>((set, get) => ({
    // Initial state
    currentPage: Page.Home,
    activeBusinessId: undefined,
    activePropertyId: undefined,
    activeFreelancerId: undefined,
    ...getInitialState(),
    fetchCount: 0,
    isFetching: false,
    toast: null,
    pendingPlanId: null,

    // Actions
    navigate: (page, id) => {
        window.scrollTo(0, 0);
        set({
            currentPage: page,
            activeBusinessId: page === Page.BusinessProfile ? id : undefined,
            activePropertyId: page === Page.PropertyListing ? id : undefined,
            activeFreelancerId: page === Page.FreelancerProfile || page === Page.EditFreelancerCV ? id : undefined,
        });
    },
    
    login: (user, token) => {
        localStorage.setItem('user', JSON.stringify(user));
        localStorage.setItem('token', token);
        const targetPage = user.businessId ? Page.Dashboard : user.freelancerId ? Page.FreelancerProfile : Page.Home;
        const id = user.businessId || user.freelancerId;
        set({ user, token, currentPage: targetPage, activeBusinessId: user.businessId, activeFreelancerId: user.freelancerId });
    },

    logout: () => {
        localStorage.removeItem('user');
        localStorage.removeItem('token');
        set({ user: null, token: null, currentPage: Page.Home });
    },
    
    toggleSaveAd: (id: number) => {
        const { savedAdIds } = get();
        const newIds = savedAdIds.includes(id) ? savedAdIds.filter(i => i !== id) : [...savedAdIds, id];
        localStorage.setItem('savedAdIds', JSON.stringify(newIds));
        set({ savedAdIds: newIds });
    },
    
    toggleSaveBusiness: (id: number) => {
        const { savedBusinessIds } = get();
        const newIds = savedBusinessIds.includes(id) ? savedBusinessIds.filter(i => i !== id) : [...savedBusinessIds, id];
        localStorage.setItem('savedBusinessIds', JSON.stringify(newIds));
        set({ savedBusinessIds: newIds });
    },
    
    toggleSaveProperty: (id: number) => {
        const { savedPropertyIds } = get();
        const newIds = savedPropertyIds.includes(id) ? savedPropertyIds.filter(i => i !== id) : [...savedPropertyIds, id];
        localStorage.setItem('savedPropertyIds', JSON.stringify(newIds));
        set({ savedPropertyIds: newIds });
    },

    startFetching: () => {
        const fetchCount = get().fetchCount + 1;
        set({ fetchCount, isFetching: true });
    },
    stopFetching: () => {
        const fetchCount = Math.max(0, get().fetchCount - 1);
        set({ fetchCount, isFetching: fetchCount > 0 });
    },

    showToast: (message, type) => set({ toast: { message, type } }),
    hideToast: () => set({ toast: null }),
    
    setPendingPlanId: (planId) => set({ pendingPlanId: planId }),
}));