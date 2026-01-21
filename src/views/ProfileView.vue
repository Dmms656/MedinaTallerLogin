<template>
  <div class="profile-container">
    <div class="profile-card">
      <h1>Mi Perfil</h1>

      <div v-if="isLoading" class="loading">
        Cargando información del perfil...
      </div>

      <div v-else-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>

      <div v-else-if="user" class="profile-content">

        <div class="avatar">
          {{ getInitial(user.email) }}
        </div>

        <div class="user-info">
          <div class="info-item">
            <span class="label">Email:</span>
            <span class="value">{{ user.email }}</span>
          </div>

          <div class="info-item">
            <span class="label">Rol:</span>
            <span class="value">{{ user.role }}</span>
          </div>

          <div class="info-item">
            <span class="label">ID de Usuario:</span>
            <span class="value">{{ user.userId }}</span>
          </div>
        </div>

        <button @click="handleLogout" class="btn-logout">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

const router = useRouter()

const user = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')

const getInitial = (email) => {
  return email ? email.charAt(0).toUpperCase() : '?'
}

const loadProfile = async () => {
  try {
    const response = await authService.getProfile()
    user.value = response.user
  } catch (error) {
    errorMessage.value = 'No se pudo cargar el perfil. Inicia sesión nuevamente.'

    setTimeout(() => {
      authService.logout()
      router.push('/login')
    }, 2000)
  } finally {
    isLoading.value = false
  }
}

const handleLogout = () => {
  authService.logout()
  router.push('/login')
}

onMounted(() => {
  loadProfile()
})
</script>

<style scoped>
.profile-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  padding: 20px;
}

.profile-card {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 500px;
  text-align: center;
}

h1 {
  margin-bottom: 30px;
  color: #333;
}

.loading {
  color: #666;
  padding: 40px 0;
}

.error-message {
  background-color: #ffebee;
  color: #c62828;
  padding: 12px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.avatar {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24px;
  color: white;
  font-size: 36px;
  font-weight: bold;
}

.user-info {
  text-align: left;
  margin-bottom: 30px;
}

.info-item {
  padding: 16px;
  border-bottom: 1px solid #eee;
}

.info-item:last-child {
  border-bottom: none;
}

.label {
  display: block;
  color: #888;
  font-size: 12px;
  text-transform: uppercase;
  margin-bottom: 4px;
}

.value {
  color: #333;
  font-size: 16px;
}

.btn-logout {
  width: 100%;
  padding: 14px;
  background-color: #ff5722;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-logout:hover {
  background-color: #e64a19;
}
</style>
