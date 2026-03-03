import axios from 'axios';
import { tokenStorage } from '../storage';


const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const client = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

client.interceptors.request.use(async (config) => {
    const token = await tokenStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
