import axios from 'axios'

export const apiClient = axios.create({
  baseURL: 'https://fakestoreapi.com',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    console.error('[API ERROR]', error)
    return Promise.reject(error)
  }
)
