import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { appConfig } from '../../config/appConfig';
import { storageService } from '../../services/storage/storageService';
import { setupMockInterceptor } from '../mock/mockInterceptor';

export const apiClient = axios.create({
  baseURL: appConfig.apiBaseUrl,
  timeout: appConfig.timeoutMs || 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: Error | null, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const formatLogData = (data: unknown, maxLen = 1200) => {
  if (data === undefined || data === null) return '';
  try {
    const sanitized =
      typeof data === 'object'
        ? JSON.parse(
            JSON.stringify(data, (key, value) =>
              key.toLowerCase().includes('password') ? '******' : value
            )
          )
        : data;
    const str = typeof sanitized === 'string' ? sanitized : JSON.stringify(sanitized, null, 2);
    if (str.length > maxLen) {
      return str.slice(0, maxLen) + `\n... [truncated ${str.length - maxLen} chars]`;
    }
    return str;
  } catch {
    return String(data);
  }
};

// Request Interceptor: Attach Bearer Token, Session ID & Log outgoing API call
apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  try {
    const token = await storageService.getAuthToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    const sessionId = await storageService.getSessionId();
    if (sessionId && config.headers) {
      config.headers['X-Session-ID'] = sessionId;
    }
  } catch (error) {
    console.warn('[apiClient] Error attaching token to request:', error);
  }

  // Attach timestamp for response time measurement
  (config as any)._requestStartTime = Date.now();

  const method = (config.method || 'get').toUpperCase();
  const fullUrl = `${config.baseURL ? config.baseURL.replace(/\/+$/, '') : ''}/${(config.url || '').replace(/^\/+/, '')}`;

  console.log(`\n==================================================`);
  console.log(`🚀 [API REQUEST] ➔ ${method} ${fullUrl}`);
  if (config.params && Object.keys(config.params).length > 0) {
    console.log(`🔍 [Params]:`, formatLogData(config.params));
  }
  if (config.data) {
    console.log(`📦 [Body]:`, formatLogData(config.data));
  }
  console.log(`==================================================\n`);

  return config;
});

// Response Interceptor: Logging, 401 Token Rotation & Global Error Handling
apiClient.interceptors.response.use(
  (response) => {
    const startTime = (response.config as any)?._requestStartTime;
    const duration = startTime ? `(${Date.now() - startTime}ms)` : '';
    const method = (response.config.method || 'get').toUpperCase();
    const fullUrl = `${response.config.baseURL ? response.config.baseURL.replace(/\/+$/, '') : ''}/${(response.config.url || '').replace(/^\/+/, '')}`;

    console.log(`\n==================================================`);
    console.log(`✅ [API RESPONSE ${response.status}] ➔ ${method} ${fullUrl} ${duration}`);
    if (response.data) {
      console.log(`📄 [Response Data]:`, formatLogData(response.data));
    }
    console.log(`==================================================\n`);

    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    const startTime = (originalRequest as any)?._requestStartTime;
    const duration = startTime ? `(${Date.now() - startTime}ms)` : '';
    const method = (originalRequest?.method || 'unknown').toUpperCase();
    const fullUrl = originalRequest
      ? `${originalRequest.baseURL ? originalRequest.baseURL.replace(/\/+$/, '') : ''}/${(originalRequest.url || '').replace(/^\/+/, '')}`
      : 'unknown url';
    const status = error.response?.status || 'NETWORK/TIMEOUT_ERROR';

    console.log(`\n==================================================`);
    console.log(`❌ [API ERROR ${status}] ➔ ${method} ${fullUrl} ${duration}`);
    if (error.response?.data) {
      console.log(`⚠️ [Error Data]:`, formatLogData(error.response.data));
    } else {
      console.log(`⚠️ [Error Message]:`, error.message);
    }
    console.log(`==================================================\n`);

    // Handle 401 Unauthorized with automatic token refresh rotation
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      // Avoid loop on refresh endpoint itself or login/register endpoint
      const isAuthEndpoint =
        originalRequest.url?.includes('/auth/login') ||
        originalRequest.url?.includes('/auth/refresh') ||
        originalRequest.url?.includes('/auth/register');

      if (!isAuthEndpoint) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              if (originalRequest.headers) {
                if (typeof (originalRequest.headers as any).set === 'function') {
                  (originalRequest.headers as any).set('Authorization', `Bearer ${token}`);
                } else {
                  originalRequest.headers.Authorization = `Bearer ${token}`;
                }
              }
              return apiClient(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }

        originalRequest._retry = true;
        isRefreshing = true;

        try {
          const refreshToken = await storageService.getRefreshToken();
          if (!refreshToken) {
            console.warn('\n⚠️ [TOKEN REFRESH] 401 detected but NO refresh token found in storage. User must log in.\n');
            processQueue(new Error('No refresh token available'), null);
            return Promise.reject(error);
          }

          console.log(`\n==================================================`);
          console.log(`🔄 [TOKEN REFRESH] ➔ Access token expired (401). Calling POST ${appConfig.apiBaseUrl}/auth/refresh...`);
          console.log(`==================================================\n`);

          const refreshResponse = await axios.post(
            `${appConfig.apiBaseUrl}/auth/refresh`,
            { refresh_token: refreshToken },
            {
              headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
              },
            }
          );

          const newAccessToken =
            refreshResponse.data?.data?.access_token ||
            refreshResponse.data?.access_token ||
            refreshResponse.data?.tokens?.access_token;

          const newRefreshToken =
            refreshResponse.data?.data?.refresh_token ||
            refreshResponse.data?.refresh_token ||
            refreshToken;

          if (newAccessToken) {
            console.log(`\n==================================================`);
            console.log(`✅ [TOKEN REFRESH SUCCESS] ➔ Fresh access token received. Updating storage & retrying original request...`);
            console.log(`==================================================\n`);

            await storageService.setAuthTokens({
              accessToken: newAccessToken,
              refreshToken: newRefreshToken,
            });

            processQueue(null, newAccessToken);

            if (originalRequest.headers) {
              if (typeof (originalRequest.headers as any).set === 'function') {
                (originalRequest.headers as any).set('Authorization', `Bearer ${newAccessToken}`);
              } else {
                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
              }
            }
            return apiClient(originalRequest);
          } else {
            throw new Error('Refresh response did not contain access_token');
          }
        } catch (refreshError: any) {
          processQueue(refreshError as Error, null);
          console.warn(`\n==================================================`);
          console.warn(`❌ [TOKEN REFRESH FAILED] ➔ ${refreshError.message || 'Refresh failed'}. Clearing auth session.`);
          console.warn(`==================================================\n`);
          await storageService.clearAuth();
          return Promise.reject(refreshError);
        } finally {
          isRefreshing = false;
        }
      }
    }

    return Promise.reject(error);
  }
);

// Install Mock Interceptor (activated if useMockApi === true or offline fallback)
setupMockInterceptor(apiClient);

export default apiClient;
