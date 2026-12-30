export const HOST = process.env.HOST ?? '';
export const PORT = process.env.PORT ?? '';
export const LOGIN_PATH = '/admin/login';
export const BASE_URL = `${HOST}:${PORT}`;
export const LOGIN_URL = `${BASE_URL}${LOGIN_PATH}`;
export const CREATE_PRODUCT_API = `${BASE_URL}/api/products`;
export const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? '';
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? '';