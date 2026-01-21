import api from './api'
import { AxiosError } from 'axios'

interface RegisterData {
  firstName: string
  lastName: string
  email: string
  password: string
}

interface LoginData {
  email: string
  password: string
}

interface AuthResponse {
  accessToken: string
  user: {
    id: string
    email: string
    role: string
  }
}

interface ApiError {
  message: string
}

const authService = {

  async register(userData: RegisterData) {
    try {
      const response = await api.post('/auth/register', userData)
      return response.data
    } catch (error) {
      const err = error as AxiosError<ApiError>
      throw err.response?.data || { message: 'Error de conexión' }
    }
  },

  async login(credentials: LoginData): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>(
        '/auth/login',
        credentials
      )

      if (response.data.accessToken) {
        localStorage.setItem('access_token', response.data.accessToken)
      }

      return response.data
    } catch (error) {
      const err = error as AxiosError<ApiError>
      throw err.response?.data || { message: 'Error de conexión' }
    }
  },

  async getProfile() {
    try {
      const response = await api.get('/auth/profile')
      return response.data
    } catch (error) {
      const err = error as AxiosError<ApiError>
      throw err.response?.data || { message: 'Error al obtener perfil' }
    }
  },

  logout(): void {
    localStorage.removeItem('access_token')
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access_token')
  },

  getToken(): string | null {
    return localStorage.getItem('access_token')
  }
}

export default authService
