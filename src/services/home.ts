import { mockBestSellers, mockCategories, mockExclusive, mockFreshDrop, mockHero, mockInspiration, mockLookCatalog, mockOccasions, mockOffer, mockRecommendations, mockTrending } from '../data/devMock';
import type { Banner, Brand, Category, FreshDrop, HeroSlide, InspirationPost, Occasion, Product, Review, Rewards } from '../types/home';
import { ApiError, apiRequest, isApiConfigured } from './apiClient';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

/**
 * Backend first. With no backend: dev builds get clearly-separated mock data,
 * production builds get a NOT_CONFIGURED error (→ honest error state with Retry).
 */
export async function load<T>(path: string, mock?: () => T, params?: Record<string, string | number>): Promise<T> {
  if (isApiConfigured()) return apiRequest<T>(path, { params });
  if (__DEV__ && mock) {
    await delay(350);
    return mock();
  }
  throw new ApiError('NOT_CONFIGURED', 'API not configured');
}

export const getHeroSlides = () => load<HeroSlide[]>('/campaigns/hero', () => mockHero);
export const getCategories = () => load<Category[]>('/categories', () => mockCategories);
export const getTrending = () => load<Product[]>('/products/trending', () => mockTrending);
export const getBestSellers = () => load<Product[]>('/products/best-sellers', () => mockBestSellers);
export const getRecommendations = () => load<Product[]>('/recommendations', () => mockRecommendations);
export const getOccasions = () => load<Occasion[]>('/occasions', () => mockOccasions);
export const getExclusiveBanner = () => load<Banner>('/collections/exclusive', () => mockExclusive);
export const getOffer = () => load<Banner | null>('/offers/featured', () => mockOffer);
export const getInspiration = () => load<InspirationPost[]>('/inspiration', () => mockInspiration);
export const getFreshDrop = () => load<FreshDrop | null>('/fresh-drops/next', mockFreshDrop);
export const getLookCatalog = () => load<Product[]>('/products/look-catalog', () => mockLookCatalog);
/** Real data only — no mock for reviews, brands or rewards (never fabricate customer content/balances). */
export const getReviews = () => load<Review[]>('/reviews/gallery', () => []);
export const getBrands = () => load<Brand[]>('/brands', () => []);
export const getRewards = () => load<Rewards>('/me/rewards');

export type NewsletterResult = 'subscribed' | 'already_subscribed' | 'unsubscribed';
export async function subscribeNewsletter(email: string): Promise<NewsletterResult> {
  try {
    await apiRequest('/newsletter/subscriptions', { method: 'POST', body: { email, consent: true } });
    return 'subscribed';
  } catch (e) {
    if (e instanceof ApiError && e.status === 409) return 'already_subscribed';
    throw e;
  }
}
export async function unsubscribeNewsletter(email: string): Promise<NewsletterResult> {
  await apiRequest('/newsletter/subscriptions', { method: 'DELETE', body: { email } });
  return 'unsubscribed';
}
export const registerFreshDropReminder = (dropId: string) => apiRequest('/fresh-drops/' + dropId + '/notify', { method: 'POST' });
