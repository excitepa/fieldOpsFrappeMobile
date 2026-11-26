import AsyncStorage from '@react-native-async-storage/async-storage';

// Every tenant answers on https://<tenant>.dinta.app. The tenants from before 2026-11-26
// also keep <tenant>.fieldops.africa, but tenants created since exist only on dinta.app.
const TENANT_BASE_DOMAIN = 'dinta.app';

// Local development: set EXPO_PUBLIC_API_URL in .env.local (e.g. http://192.168.1.20:8000)
// to send every tenant's requests to that backend instead of https://<tenant>.dinta.app.
const API_URL_OVERRIDE = process.env.EXPO_PUBLIC_API_URL?.trim().replace(/\/+$/, '');

const ACCESS_TOKEN_KEY = 'fieldops_access_token';
const TENANT_ID_KEY = 'fieldops_tenant_id';

const USER_INFO_KEY = 'fieldops_user_info';

export const getBaseUrl = (tenantId: string) =>
  API_URL_OVERRIDE || `https://${tenantId}.${TENANT_BASE_DOMAIN}`;

export const setAccessToken = (token: string) => AsyncStorage.setItem(ACCESS_TOKEN_KEY, token);
export const getAccessToken = () => AsyncStorage.getItem(ACCESS_TOKEN_KEY);
export const clearAccessToken = () => AsyncStorage.removeItem(ACCESS_TOKEN_KEY);

export const setTenantId = (tenantId: string) => AsyncStorage.setItem(TENANT_ID_KEY, tenantId);
export const getTenantId = () => AsyncStorage.getItem(TENANT_ID_KEY);

export const setUserInfo = (userInfo: any) => AsyncStorage.setItem(USER_INFO_KEY, JSON.stringify(userInfo));
export const getUserInfo = async (): Promise<any | null> => {
  const raw = await AsyncStorage.getItem(USER_INFO_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};
export const clearUserInfo = () => AsyncStorage.removeItem(USER_INFO_KEY);
