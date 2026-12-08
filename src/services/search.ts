import { mockBestSellers, mockLookCatalog, mockRecommendations, mockTrending } from '../data/devMock';
import type { Paginated, ProductSummary, SearchSort } from '../types/product';
import { apiRequest, isApiConfigured } from './apiClient';

export type SearchParams = { q: string; category?: string | null; collection?: string | null; sort?: SearchSort; page?: number; signal?: AbortSignal };

/** GET /products/search — backend contract: `Paginated<ProductSummary>`. */
export async function searchProducts({ q, category, collection, sort = 'relevance', page = 1, signal }: SearchParams): Promise<Paginated<ProductSummary>> {
  if (!isApiConfigured() && __DEV__) {
    // DEV ONLY: local mock so navigation can be exercised without a backend.
    await new Promise((r) => setTimeout(r, 300));
    const all = [...mockTrending, ...mockBestSellers, ...mockRecommendations, ...mockLookCatalog];
    const term = q.toLowerCase();
    const items = all.filter((p) => !term || p.name.toLowerCase().includes(term)).map((p) => ({ id: p.id, name: p.name, price: p.price, currency: p.currency, imageUrl: p.imageUrl ?? null }));
    if (sort === 'price_asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') items.sort((a, b) => b.price - a.price);
    return { items: page === 1 ? items : [], page, pageSize: 20, hasMore: false };
  }
  return apiRequest<Paginated<ProductSummary>>('/products/search', { params: { q, category, collection, sort, page, pageSize: 20 }, signal });
}
