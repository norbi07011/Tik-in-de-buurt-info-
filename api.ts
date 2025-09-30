import { MOCK_ADS, MOCK_BUSINESSES, MOCK_REVIEWS, MOCK_GALLERY_IMAGES, MOCK_COMMENTS, MOCK_PROPERTY_LISTINGS, MOCK_FREELANCERS, JOB_CATEGORIES, MOCK_POSTS, MOCK_PLANS, MOCK_INVOICES, MOCK_AD_ANALYTICS } from './constants';
import type { Ad, AdWithBusiness, Business, User, Category, Review, Comment, PropertyListing, PropertyStatus, PropertyType, Freelancer, Post, PostType, PostWithBusiness, Plan, Invoice, DashboardStats, AdAnalyticsData, CV } from './types';
import i18n from 'i18next';
import { useStore } from './store';

// In-memory database for simulation
let users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com', businessId: 1 },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', businessId: 2 },
    { id: 3, name: 'Mario Rossi', email: 'mario@example.com', businessId: 3 },
    { id: 4, name: 'Anna Bloem', email: 'anna@example.com', businessId: 4 },
    { id: 5, name: 'Real Estate Agent', email: 'agent@example.com', businessId: 5 },
    { id: 6, name: 'Tech Fixer', email: 'tech@example.com', businessId: 6 },
];
let ads: Ad[] = [...MOCK_ADS];
let businesses: Business[] = [...MOCK_BUSINESSES];
let freelancers: Freelancer[] = [...MOCK_FREELANCERS];
let comments: Comment[] = [...MOCK_COMMENTS];
let propertyListings: PropertyListing[] = [...MOCK_PROPERTY_LISTINGS];
let posts: Post[] = [...MOCK_POSTS];
let nextUserId = 7; // Start after mock business owners
let nextBusinessId = 7;
let nextAdId = MOCK_ADS.length + 1;
let nextPropertyId = MOCK_PROPERTY_LISTINGS.length + 1;
let nextCommentId = MOCK_COMMENTS.length + 1;
let nextReviewId = MOCK_REVIEWS.length + 1;
let nextPostId = MOCK_POSTS.length + 1;


// Simulate a network delay
const networkDelay = (ms: number) => new Promise(res => setTimeout(res, ms));

const isAdActive = (ad: Ad): boolean => {
    const currentDate = new Date();
    currentDate.setHours(0, 0, 0, 0); // Compare dates only

    if (!ad.startDate) {
        return true; // No schedule, always active
    }

    const startDate = new Date(ad.startDate);
    if (ad.endDate) {
        const endDate = new Date(ad.endDate);
        return startDate <= currentDate && currentDate <= endDate;
    }

    return startDate <= currentDate;
};

// Helper function to wrap API calls with global loading state
const withFetching = async <T>(apiCall: () => Promise<T>): Promise<T> => {
    const { startFetching, stopFetching } = useStore.getState();
    startFetching();
    try {
        const result = await apiCall();
        return result;
    } catch (error) {
        throw error;
    } finally {
        stopFetching();
    }
};

export const api = {
    // --- Auth ---
    login: async (email: string, password: string): Promise<{ user: User, token: string }> => 
        withFetching(async () => {
            await networkDelay(1000);
            const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
            if (!user || password !== 'password123') {
                throw new Error('error_invalid_credentials');
            }
            return { user, token: 'fake-jwt-token' };
        }),

    register: async (name: string, email: string, password: string): Promise<{ user: User, token: string }> => 
        withFetching(async () => {
            await networkDelay(1500);
            if (!name || !email || !password) {
                throw new Error('error_all_fields_required');
            }
            if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                throw new Error('error_email_in_use');
            }
            const newUser: User = { id: nextUserId++, name, email };
            users.push(newUser);
            return { user: newUser, token: 'fake-jwt-token-for-new-user' };
        }),

    registerBusiness: async (data: any): Promise<{ user: User, token: string, business: Business }> => 
        withFetching(async () => {
            await networkDelay(2000);

            if (users.some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
                throw new Error('error_email_in_use');
            }
            
            const newUser: User = { id: nextUserId++, name: data.name, email: data.email };
            users.push(newUser);
            
            const newBusiness: Business = {
                id: nextBusinessId++,
                ownerId: newUser.id,
                nameKey: data.businessName,
                descriptionKey: data.businessDescription,
                categoryKey: data.category,
                logoUrl: "https://i.imgur.com/sC3bL2T.png",
                coverImageUrl: "https://i.imgur.com/O2jOC2c.jpeg",
                rating: 0,
                reviewCount: 0,
                adCount: 0,
                isVerified: false,
                phone: data.phone,
                website: data.website,
                googleMapsUrl: data.googleMapsUrl,
                instagram: data.instagram,
                facebook: data.facebook,
                twitter: data.twitter,
                linkedin: data.linkedin,
                tiktokUrl: data.tiktokUrl,
                otherLinkUrl: data.otherLinkUrl,
                openingHours: { "Ma-Vr": "09:00 - 17:00" },
                services: [{ name: "New Service" }],
                address: {
                    street: data.street,
                    postalCode: data.postalCode,
                    city: data.city,
                    country: "Netherlands",
                },
                kvkNumber: data.kvkNumber,
                btwNumber: data.btwNumber,
                iban: data.iban,
                establishedYear: data.establishedYear ? parseInt(data.establishedYear, 10) : undefined,
                teamSize: data.teamSize,
                paymentMethods: data.paymentMethods ? data.paymentMethods.split(',').map((s: string) => s.trim()) : [],
                spokenLanguages: data.spokenLanguages ? data.spokenLanguages.split(',').map((s: string) => s.trim()) : [],
                companyMotto: data.companyMotto,
                sustainabilityInfo: data.sustainabilityInfo,
                certifications: data.certifications ? data.certifications.split(',').map((s: string) => s.trim()) : [],
                otherLocations: data.otherLocations,
                createdAt: new Date().toISOString(),
                subscriptionStatus: 'inactive',
            };
            businesses.push(newBusiness);
            newUser.businessId = newBusiness.id;
            
            i18n.addResource('en', 'translation', newBusiness.nameKey, data.businessName);
            i18n.addResource('nl', 'translation', newBusiness.nameKey, data.businessName);
            i18n.addResource('pl', 'translation', newBusiness.nameKey, data.businessName);
            i18n.addResource('en', 'translation', newBusiness.descriptionKey, data.businessDescription);
            i18n.addResource('nl', 'translation', newBusiness.descriptionKey, data.businessDescription);
            i18n.addResource('pl', 'translation', newBusiness.descriptionKey, data.businessDescription);

            return { user: newUser, token: 'fake-jwt-token-for-new-business', business: newBusiness };
        }),

    // --- Ads ---
    fetchAds: async (filters: { city?: string; category?: Category | ''; mediaType?: 'video' | 'image' }): Promise<AdWithBusiness[]> => 
        withFetching(async () => {
            await networkDelay(1500);

            const activeAds = ads.filter(isAdActive);
            let filteredAds = [...activeAds];

            if (filters.city) {
                filteredAds = filteredAds.filter(ad => ad.city === filters.city);
            }
            if (filters.category) {
                filteredAds = filteredAds.filter(ad => ad.category === filters.category);
            }
            if (filters.mediaType) {
                filteredAds = filteredAds.filter(ad => ad.mediaType === filters.mediaType);
            }

            const sortedAds = filteredAds.sort((a, b) => b.id - a.id);
            
            return sortedAds.map(ad => ({
                ...ad,
                business: businesses.find(b => b.id === ad.businessId)!,
            }));
        }),
    
    fetchDeals: async (): Promise<AdWithBusiness[]> => 
        withFetching(async () => {
            await networkDelay(1200);

            const activeAds = ads.filter(isAdActive);

            const dealAds = activeAds
                .filter(ad => ad.discountPercentage && ad.discountPercentage >= 35)
                .sort((a, b) => (b.discountPercentage || 0) - (a.discountPercentage || 0));

            return dealAds.map(ad => ({
                ...ad,
                business: businesses.find(b => b.id === ad.businessId)!,
            }));
        }),

    createAd: async (adData: any): Promise<Ad | PropertyListing> => 
        withFetching(async () => {
            await networkDelay(1500);

            if (adData.adType === 'property') {
                const newProperty: PropertyListing = {
                    id: nextPropertyId++,
                    businessId: adData.businessId,
                    title: adData.title,
                    address: { street: adData.street, postalCode: adData.postalCode, city: adData.city, country: "Netherlands" },
                    status: adData.status as PropertyStatus,
                    type: adData.type as PropertyType,
                    price: parseFloat(adData.price),
                    livingArea: parseInt(adData.livingArea),
                    plotSize: adData.plotSize ? parseInt(adData.plotSize) : undefined,
                    bedrooms: parseInt(adData.bedrooms),
                    bathrooms: parseInt(adData.bathrooms),
                    yearBuilt: parseInt(adData.yearBuilt),
                    energyLabel: adData.energyLabel,
                    description: adData.description,
                    photos: adData.photos || [],
                };
                propertyListings.unshift(newProperty);
                return newProperty;
            } else {
                const newAd: Ad = {
                    ...adData,
                    id: nextAdId++,
                    isSponsored: false,
                    likeCount: 0,
                    commentCount: 0,
                    isLikedByCurrentUser: false,
                    discountPercentage: adData.discountPercentage ? Number(adData.discountPercentage) : undefined,
                };
                ads.unshift(newAd);
                const business = businesses.find(b => b.id === adData.businessId);
                if (business) business.adCount++;
                return newAd;
            }
        }),

    fetchAdsByIds: async (ids: number[]): Promise<AdWithBusiness[]> => 
        withFetching(async () => {
            await networkDelay(500);
            const savedAds = ads.filter(ad => ids.includes(ad.id));
            return savedAds.map(ad => ({ ...ad, business: businesses.find(b => b.id === ad.businessId)! }));
        }),

    fetchAdsByBusinessId: async (businessId: number): Promise<AdWithBusiness[]> => {
        await networkDelay(1000);
        const businessAds = ads.filter(ad => ad.businessId === businessId);
        return businessAds.map(ad => ({ ...ad, business: businesses.find(b => b.id === ad.businessId)! }));
    },

    toggleAdLike: async (adId: number, like: boolean): Promise<{ likeCount: number }> => {
        await networkDelay(300);
        const ad = ads.find(p => p.id === adId);
        if (!ad) throw new Error("Ad not found");
        ad.likeCount = like ? ad.likeCount + 1 : Math.max(0, ad.likeCount - 1);
        ad.isLikedByCurrentUser = like;
        return { likeCount: ad.likeCount };
    },

    fetchAdAnalytics: async (adId: number): Promise<AdAnalyticsData> => 
        withFetching(async () => {
            await networkDelay(1200);
            const analytics = MOCK_AD_ANALYTICS.find(a => a.adId === adId);
            if (!analytics) return { adId, impressions: 0, ctr: 0, engagementRate: 0, trend: [] };
            return analytics;
        }),

    // --- Businesses ---
    fetchBusinesses: async (filters: { search?: string, category?: Category | '', city?: string }): Promise<Business[]> => 
        withFetching(async () => {
            await networkDelay(1000);
            let filteredBusinesses = businesses.filter(b => b.subscriptionStatus === 'active' || b.subscriptionStatus === 'past_due');
            if (filters.city) filteredBusinesses = filteredBusinesses.filter(b => b.address.city === filters.city);
            if (filters.category) filteredBusinesses = filteredBusinesses.filter(b => b.categoryKey === filters.category);
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                filteredBusinesses = filteredBusinesses.filter(b => 
                    b.nameKey.toLowerCase().includes(searchTerm) || 
                    b.descriptionKey.toLowerCase().includes(searchTerm) ||
                    b.categoryKey.toLowerCase().includes(searchTerm)
                );
            }
            return filteredBusinesses;
        }),

    fetchBusinessById: async (id: number): Promise<Business> => {
        await networkDelay(800);
        const business = businesses.find(b => b.id === id);
        if (!business) throw new Error("Business not found.");
        return business;
    },
    
    fetchBusinessByOwnerId: async (ownerId: number): Promise<Business> => 
        withFetching(async () => {
            await networkDelay(700);
            const business = businesses.find(b => b.ownerId === ownerId);
            if (!business) {
                const user = users.find(u => u.id === ownerId);
                if(user && user.businessId) {
                    const businessById = businesses.find(b => b.id === user.businessId);
                    if (businessById) return businessById;
                }
                throw new Error("Business not found for this owner.");
            }
            return business;
        }),

    updateBusiness: async (updatedData: Business): Promise<Business> => 
        withFetching(async () => {
            const { showToast } = useStore.getState();
            await networkDelay(1500);
            const businessIndex = businesses.findIndex(b => b.id === updatedData.id);
            if (businessIndex === -1) throw new Error("Business not found to update.");
            
            i18n.addResourceBundle('en', 'translation', { [updatedData.nameKey]: updatedData.nameKey, [updatedData.descriptionKey]: updatedData.descriptionKey });
            i18n.addResourceBundle('nl', 'translation', { [updatedData.nameKey]: updatedData.nameKey, [updatedData.descriptionKey]: updatedData.descriptionKey });
            i18n.addResourceBundle('pl', 'translation', { [updatedData.nameKey]: updatedData.nameKey, [updatedData.descriptionKey]: updatedData.descriptionKey });
            
            businesses[businessIndex] = updatedData;
            showToast(i18n.t('profile_updated_success'), 'success');
            return businesses[businessIndex];
        }),

    fetchReviewsForBusiness: async (businessId: number): Promise<Review[]> => {
        await networkDelay(1200);
        return MOCK_REVIEWS.filter(review => review.businessId === businessId);
    },

    fetchAllReviewsForBusiness: async (businessId: number): Promise<Review[]> => 
        withFetching(async () => {
            await networkDelay(1000);
            return [...MOCK_REVIEWS].filter(r => r.businessId === businessId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        }),

    postBusinessReview: async (targetBusinessId: number, authorBusinessId: number, rating: number, text: string): Promise<Review> => 
        withFetching(async () => {
            const { showToast } = useStore.getState();
            await networkDelay(1000);

            const authorBusiness = businesses.find(b => b.id === authorBusinessId);
            if (!authorBusiness) throw new Error("Author business not found.");

            const newReview: Review = {
                id: nextReviewId++,
                businessId: targetBusinessId,
                author: i18n.t(authorBusiness.nameKey),
                authorType: 'business',
                authorBusinessId: authorBusiness.id,
                avatarUrl: authorBusiness.logoUrl,
                rating,
                text,
                date: new Date().toISOString(),
            };
            MOCK_REVIEWS.unshift(newReview);
            showToast(i18n.t('review_posted_successfully'), 'success');
            return newReview;
        }),
    
    fetchGalleryForBusiness: async (businessId: number): Promise<string[]> => {
        await networkDelay(1000);
        return MOCK_GALLERY_IMAGES[businessId] || [];
    },

    fetchCommentsForAd: async (adId: number): Promise<Comment[]> => {
        await networkDelay(800);
        return comments.filter(c => c.adId === adId).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    },

    fetchCommentsForPost: async (postId: number): Promise<Comment[]> => {
        await networkDelay(800);
        return comments.filter(c => c.postId === postId).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    },

    postComment: async (target: { adId?: number; postId?: number }, text: string, author: string, avatarUrl: string): Promise<Comment> => {
        await networkDelay(500);
        const newComment: Comment = {
            id: nextCommentId++, adId: target.adId || 0, postId: target.postId || 0,
            text, author, avatarUrl, date: new Date().toISOString(),
        };
        comments.push(newComment);
        if (target.adId) { const ad = ads.find(a => a.id === target.adId); if (ad) ad.commentCount++; }
        if (target.postId) { const post = posts.find(p => p.id === target.postId); if (post) post.commentCount++; }
        return newComment;
    },

    // --- Real Estate ---
    fetchPropertyListings: async (filters: any): Promise<PropertyListing[]> => 
        withFetching(async () => {
            await networkDelay(1000);
            let filteredListings = [...propertyListings];
            if (filters.search) {
                const term = filters.search.toLowerCase();
                filteredListings = filteredListings.filter(p => p.title.toLowerCase().includes(term) || p.address.street.toLowerCase().includes(term) || p.address.city.toLowerCase().includes(term));
            }
            if (filters.status) filteredListings = filteredListings.filter(p => p.status === filters.status);
            if (filters.type) filteredListings = filteredListings.filter(p => p.type === filters.type);
            if (filters.priceMin) filteredListings = filteredListings.filter(p => p.price >= Number(filters.priceMin));
            if (filters.priceMax) filteredListings = filteredListings.filter(p => p.price <= Number(filters.priceMax));
            if (filters.bedrooms) filteredListings = filteredListings.filter(p => p.bedrooms >= Number(filters.bedrooms));
            return filteredListings;
        }),

    fetchPropertyListingById: async (id: number): Promise<PropertyListing> => {
        await networkDelay(700);
        const listing = propertyListings.find(p => p.id === id);
        if (!listing) throw new Error("Property listing not found.");
        return listing;
    },

    updatePropertyListing: async (listingData: PropertyListing): Promise<PropertyListing> => 
        withFetching(async () => {
            await networkDelay(1000);
            const index = propertyListings.findIndex(p => p.id === listingData.id);
            if (index === -1) throw new Error("Property listing to update not found.");
            propertyListings[index] = listingData;
            return propertyListings[index];
        }),

    fetchPropertiesByIds: async (ids: number[]): Promise<PropertyListing[]> => 
        withFetching(async () => {
            await networkDelay(500);
            return propertyListings.filter(p => ids.includes(p.id));
        }),

    // --- Freelancers (Klussen) ---
    fetchFreelancers: async (filters: { search?: string, category?: string, city?: string }): Promise<Freelancer[]> => 
        withFetching(async () => {
            await networkDelay(900);
            let filteredFreelancers = [...freelancers];
            if (filters.city) filteredFreelancers = filteredFreelancers.filter(f => f.city === filters.city);
            if (filters.category) {
                const categoryKey = JOB_CATEGORIES.find(c => c.id === filters.category)?.translationKey;
                if(categoryKey) filteredFreelancers = filteredFreelancers.filter(f => f.specializationKey === categoryKey);
            }
            if (filters.search) {
                const searchTerm = filters.search.toLowerCase();
                filteredFreelancers = filteredFreelancers.filter(f => i18n.t(f.nameKey).toLowerCase().includes(searchTerm) || i18n.t(f.specializationKey).toLowerCase().includes(searchTerm));
            }
            return filteredFreelancers;
        }),

    fetchFreelancerById: async (id: number): Promise<Freelancer> => {
        await networkDelay(600);
        const freelancer = freelancers.find(f => f.id === id);
        if (!freelancer) throw new Error("Freelancer not found.");
        return freelancer;
    },
    
    updateFreelancer: async (updatedData: Freelancer): Promise<Freelancer> => {
        // Not wrapped in `withFetching` to support silent autosave
        await networkDelay(500);
        const freelancerIndex = freelancers.findIndex(f => f.id === updatedData.id);
        if (freelancerIndex === -1) throw new Error("Freelancer not found to update.");
        
        // Convert translation keys back to plain text for mock data
        i18n.addResourceBundle('en', 'translation', { [updatedData.nameKey]: updatedData.nameKey, [updatedData.aboutKey]: updatedData.aboutKey });
        i18n.addResourceBundle('nl', 'translation', { [updatedData.nameKey]: updatedData.nameKey, [updatedData.aboutKey]: updatedData.aboutKey });
        i18n.addResourceBundle('pl', 'translation', { [updatedData.nameKey]: updatedData.nameKey, [updatedData.aboutKey]: updatedData.aboutKey });
        
        freelancers[freelancerIndex] = updatedData;
        return freelancers[freelancerIndex];
    },

    saveCvDraft: async (freelancerId: number, cvData: CV): Promise<{ status: 'ok' }> => {
        // This is a stubbed method for autosaving to a backend.
        // It doesn't use `withFetching` to avoid showing the global loading bar.
        await networkDelay(300);
        console.log(`[Autosave] Saving draft for freelancer ${freelancerId}`, cvData);
        // In a real app, this would be a POST/PUT to /api/cv/draft
        return { status: 'ok' };
    },

    fetchReviewsForFreelancer: async (freelancerId: number): Promise<Review[]> => {
        await networkDelay(1000);
        return MOCK_REVIEWS.filter(review => review.freelancerId === freelancerId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    },

    postFreelancerReview: async (freelancerId: number, rating: number, text: string): Promise<Review> => 
        withFetching(async () => {
            const { showToast, user } = useStore.getState();
            await networkDelay(1000);

            if (!user) throw new Error("User not logged in.");

            const newReview: Review = {
                id: nextReviewId++,
                freelancerId,
                author: user.name,
                authorType: 'user',
                avatarUrl: "https://i.imgur.com/sC3bL2T.png", // Using a generic avatar for new user reviews
                rating,
                text,
                date: new Date().toISOString(),
            };
            MOCK_REVIEWS.unshift(newReview);

            const freelancer = freelancers.find(f => f.id === freelancerId);
            if (freelancer) {
                const allReviewsForFreelancer = MOCK_REVIEWS.filter(r => r.freelancerId === freelancerId);
                const totalRating = allReviewsForFreelancer.reduce((sum, r) => sum + r.rating, 0);
                freelancer.rating = totalRating / allReviewsForFreelancer.length;
                freelancer.reviewCount = allReviewsForFreelancer.length;
            }

            showToast(i18n.t('review_posted_successfully'), 'success');
            return newReview;
        }),

    // --- Posts (Wall) ---
    fetchPosts: async (filters: { businessId?: number; search?: string; sortBy?: 'newest' | 'most_liked' } = {}): Promise<PostWithBusiness[]> => {
        await networkDelay(1000);

        let filteredPosts = [...posts];
        if (filters.businessId) filteredPosts = filteredPosts.filter(p => p.businessId === filters.businessId);

        const allBusinesses = [...businesses];
        if (filters.search) {
            const searchTerm = filters.search.toLowerCase();
            filteredPosts = filteredPosts.filter(post => {
                const business = allBusinesses.find(b => b.id === post.businessId);
                const businessName = business ? i18n.t(business.nameKey).toLowerCase() : '';
                return post.content.toLowerCase().includes(searchTerm) || businessName.includes(searchTerm);
            });
        }
        if (filters.sortBy === 'most_liked') filteredPosts.sort((a, b) => b.likeCount - a.likeCount);
        else filteredPosts.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        
        return filteredPosts.map(post => ({ ...post, business: allBusinesses.find(b => b.id === post.businessId)! }));
    },
    
    createPost: async (postData: { businessId: number; type: PostType; content: string; mediaUrl?: string }): Promise<Post> => 
        withFetching(async () => {
            await networkDelay(1200);

            const newPost: Post = {
                id: nextPostId++, businessId: postData.businessId, type: postData.type,
                content: postData.content, mediaUrl: postData.mediaUrl, createdAt: new Date().toISOString(),
                likeCount: 0, commentCount: 0, isLikedByCurrentUser: false,
            };
            posts.unshift(newPost);
            
            if (newPost.type === 'video' && newPost.mediaUrl) {
                const business = businesses.find(b => b.id === newPost.businessId);
                if (business) {
                    const newAd: Ad = {
                        id: nextAdId++, businessId: newPost.businessId, title: newPost.content.substring(0, 50),
                        structuredDescription: { benefit: "Check out our latest video!", features: "", solution: "" },
                        city: business.address.city, category: business.categoryKey, mediaUrls: [newPost.mediaUrl],
                        mediaType: 'video', tags: [], isSponsored: false, likeCount: 0, commentCount: 0,
                    };
                    ads.unshift(newAd);
                    business.adCount++;
                }
            }
            return newPost;
        }),

    togglePostLike: async (postId: number, like: boolean): Promise<{ likeCount: number }> => {
        await networkDelay(300);
        const post = posts.find(p => p.id === postId);
        if (!post) throw new Error("Post not found");
        post.likeCount = like ? post.likeCount + 1 : Math.max(0, post.likeCount - 1);
        post.isLikedByCurrentUser = like;
        return { likeCount: post.likeCount };
    },
    
    // --- Subscription & Dashboard ---
    fetchDashboardStats: async (businessId: number): Promise<DashboardStats> => 
        withFetching(async () => {
            await networkDelay(1200);
            return {
                profileViews: { value: 1345, change: 12.5 }, adClicks: { value: 876, change: -5.2 },
                newLikes: { value: 213, change: 8.0 },
                recentActivities: [
                    { id: 1, type: 'review', text: `Anna V. left a 5-star review.`, timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString() },
                    { id: 2, type: 'like', text: `Your ad "New collection..." received 15 new likes.`, timestamp: new Date(Date.now() - 5 * 3600 * 1000).toISOString() },
                    { id: 3, type: 'comment', text: `Mark D. commented on your post "Start your week right...".`, timestamp: new Date(Date.now() - 24 * 3600 * 1000).toISOString() },
                    { id: 4, type: 'ad_created', text: `Your ad "Morning Boost..." is now live.`, timestamp: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString() },
                ],
            };
        }),

    fetchPlans: async (): Promise<Plan[]> => {
        await networkDelay(500);
        return MOCK_PLANS;
    },

    fetchInvoices: async (businessId: number): Promise<Invoice[]> => 
        withFetching(async () => {
            await networkDelay(800);
            return MOCK_INVOICES.filter(inv => inv.businessId === businessId);
        }),

    createCheckoutSession: async (businessId: number, planId: string): Promise<{ success: boolean }> => 
        withFetching(async () => {
            await networkDelay(1500);
            const business = businesses.find(b => b.id === businessId);
            if (!business) throw new Error("Business not found");
            return { success: true };
        }),

    activateSubscription: async (businessId: number, planId: string): Promise<Business> => 
        withFetching(async () => {
            await networkDelay(500);
            const businessIndex = businesses.findIndex(b => b.id === businessId);
            if (businessIndex === -1) throw new Error("Business not found");
            
            const plan = MOCK_PLANS.find(p => p.id === planId);
            if (!plan) throw new Error("Plan not found");

            const expiryDate = new Date();
            if (plan.intervalKey === 'month') expiryDate.setMonth(expiryDate.getMonth() + 1);
            else if (plan.intervalKey === 'year') expiryDate.setFullYear(expiryDate.getFullYear() + 1);
            else if (plan.intervalKey === '2_years') expiryDate.setFullYear(expiryDate.getFullYear() + 2);
            
            businesses[businessIndex].subscriptionStatus = 'active';
            businesses[businessIndex].planId = planId;
            businesses[businessIndex].subscriptionExpiresAt = expiryDate.toISOString();
            businesses[businessIndex].isVerified = planId === 'plan_yearly' || planId === 'plan_two_year';

            return businesses[businessIndex];
        }),

    cancelSubscription: async (businessId: number): Promise<Business> => 
        withFetching(async () => {
            await networkDelay(1000);
            const businessIndex = businesses.findIndex(b => b.id === businessId);
            if (businessIndex === -1) throw new Error("Business not found");
            
            businesses[businessIndex].subscriptionStatus = 'canceled';
            businesses[businessIndex].isVerified = false;
            return businesses[businessIndex];
        }),
    
    submitSupportTicket: async (ticketData: { category: string; subject: string; message: string; attachment?: File }): Promise<{ success: boolean }> => 
        withFetching(async () => {
            const { showToast } = useStore.getState();
            await networkDelay(1500);
            console.log("Submitting support ticket:", ticketData);
            showToast(i18n.t('ticket_submitted_success'), 'success');
            return { success: true };
        }),
    
    submitServiceOrder: async (orderData: { serviceName: string; email: string; description: string; fileCount: number }): Promise<{ success: boolean }> => 
        withFetching(async () => {
            const { showToast } = useStore.getState();
            await networkDelay(1500);
            console.log("Submitting NORBS SERVICE order:", orderData);
            showToast(i18n.t('inquiry_sent_successfully'), 'success');
            return { success: true };
        }),
        
    fetchBusinessProfileData: async (id: number): Promise<{
        business: Business;
        reviews: Review[];
        gallery: string[];
        ads: AdWithBusiness[];
        posts: PostWithBusiness[];
    }> => withFetching(async () => {
            await networkDelay(1200); // Simulate combined network time

            // Directly call internal implementations to avoid nested withFetching calls
            const business = await api.fetchBusinessById(id);
            const reviews = await api.fetchReviewsForBusiness(id);
            const gallery = await api.fetchGalleryForBusiness(id);
            const ads = await api.fetchAdsByBusinessId(id);
            const posts = await api.fetchPosts({ businessId: id });

            return { business, reviews, gallery, ads, posts };
        }),

    fetchFreelancerProfileData: async (id: number): Promise<{
        freelancer: Freelancer;
        reviews: Review[];
    }> => withFetching(async () => {
        await networkDelay(1200);
        const freelancer = await api.fetchFreelancerById(id);
        const reviews = await api.fetchReviewsForFreelancer(id);
        return { freelancer, reviews };
    }),
};