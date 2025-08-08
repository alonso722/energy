import axios from 'axios'
const baseURL = import.meta.env.VITE_BASE_URL || 'http://localhost:8070'

const api = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default function useApi() {
  return {
    get: api.get,
    post: api.post,
    put: api.put,
    patch: api.patch,
    delete: api.delete
  }
}
