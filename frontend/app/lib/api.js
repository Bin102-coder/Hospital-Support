// Địa chỉ backend. Trên Vercel: đặt biến môi trường NEXT_PUBLIC_API_URL rồi deploy lại.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/+$/, '')
