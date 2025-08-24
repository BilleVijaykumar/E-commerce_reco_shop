import axios from 'axios'
export const API = import.meta.env.VITE_API || 'http://localhost:5000/api'
export const authHeader = () => {
  const t = localStorage.getItem('token');
  return t ? { Authorization: `Bearer ${t}` } : {}
}
export const client = axios.create({ baseURL: API })
