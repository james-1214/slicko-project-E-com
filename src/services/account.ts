import { ENDPOINTS } from '../config/endpoints';
import type { Order } from '../types/checkout';
import type { Balance } from '../types/account';
import { ApiError } from './apiClient';
import { commerceRequest, isDevMock } from './commerce/http';

/**
 * Account endpoints. They need the signed-in customer, so there is deliberately NO dev mock data:
 * orders and balances are customer data. Without a backend each call rejects with NOT_CONFIGURED and
 * the screen shows the honest "Not connected yet" state (same rule as the rest of the app).
 */
const notConnected = (what: string) => Promise.reject(new ApiError('NOT_CONFIGURED', `${what}: no backend is connected.`));

/** GET /orders → Order[] (newest first). Same `Order` shape as GET /orders/:orderId. */
export const getOrders = (): Promise<Order[]> => (isDevMock() ? notConnected('Orders') : commerceRequest<Order[]>(ENDPOINTS.orders.list));

/** GET /me/balance → Balance */
export const getBalance = (): Promise<Balance> => (isDevMock() ? notConnected('SLICKO Balance') : commerceRequest<Balance>(ENDPOINTS.account.balance));
