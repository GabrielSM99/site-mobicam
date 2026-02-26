import axios from 'axios';
import { appParams } from '@/lib/app-params';

const { appBaseUrl } = appParams;

export const api = axios.create({
  baseURL: appBaseUrl || 'http://localhost:3000',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.response.use(
  response => response.data, 
  error => Promise.reject(error)
);