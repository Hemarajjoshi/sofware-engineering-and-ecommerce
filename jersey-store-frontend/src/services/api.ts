import axios from 'axios';

const API_URL = 'http://localhost:8000/api/';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('accessToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const authService = {
    login: async (credentials: any) => {
        const response = await api.post('token/', credentials);
        if (response.data.access) {
            localStorage.setItem('accessToken', response.data.access);
            localStorage.setItem('refreshToken', response.data.refresh);
        }
        return response.data;
    },
    logout: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
    },
    getCurrentUser: () => api.get('me/'),
    register: (userData: any) => api.post('register/', userData),
};

export const productService = {
    getAll: () => api.get('products/'),
    getById: (id: string) => api.get(`products/${id}/`),
};

export const orderService = {
    create: (orderData: any) => api.post('orders/', orderData),
    getAll: () => api.get('orders/'),
};

export const paymentService = {
    initiateKhalti: (orderId: number) => api.post('payment/khalti/initiate/', { order_id: orderId }),
    verifyKhalti: (pidx: string) => api.post('payment/khalti/verify/', { pidx }),
};

export default api;
