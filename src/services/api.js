import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api', // Adjust if your backend port is different
    withCredentials: true,
});

// Request interceptor to add the access token to the headers
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('adminToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle unauthorized errors
api.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // If the error is 401 and we haven't retried yet
        if (error.response && error.response.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                // Attempt to refresh the token
                const response = await axios.get(`${api.defaults.baseURL}/auth/refresh`, {
                    withCredentials: true
                });

                const { accessToken } = response.data;

                // Store the new token
                localStorage.setItem('adminToken', accessToken);

                // Update the original request with the new token
                originalRequest.headers.Authorization = `Bearer ${accessToken}`;

                // Retry the original request
                return api(originalRequest);
            } catch (refreshError) {
                // If refresh fails, redirect to login
                if (!window.location.pathname.includes('/login')) {
                    localStorage.removeItem('adminToken');
                    localStorage.removeItem('adminUser');
                    window.location.href = '/login';
                }
            }
        }

        return Promise.reject(error);
    }
);

export const authApi = {
    login: (credentials) => api.post('/auth/login', credentials),
    logout: () => {
        localStorage.removeItem('adminToken');
        localStorage.removeItem('adminUser');
        return api.post('/auth/logout');
    },
    getMe: () => api.get('/auth/me'),
};

export const customerApi = {
    getAll: () => api.get('/auth/customers'),
    getOne: (id) => api.get(`/auth/customers/${id}`),
    create: (data) => api.post('/auth/customers', data),
    update: (id, data) => api.put(`/auth/customers/${id}`, data),
    delete: (id) => api.delete(`/auth/customers/${id}`),
};

export default api;
