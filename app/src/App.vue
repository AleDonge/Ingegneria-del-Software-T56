<script setup>
import { onMounted, ref } from 'vue'

const status = ref('Verifica in corso…')
const user = ref(null)
const token = ref(localStorage.getItem('token') || '')

// Form state
const mode = ref('login') // 'login' | 'register'
const email = ref('')
const password = ref('')
const role = ref('citizen')
const errorMessage = ref('')
const successMessage = ref('')
const isLoading = ref(false)

const checkHealth = async () => {
  try {
    const response = await fetch('/api/v1/health')
    if (response.status === 503) {
      status.value = 'API raggiungibile; MongoDB non disponibile.'
    } else if (response.ok && (await response.json()).database === 'reachable') {
      status.value = 'API e MongoDB raggiungibili.'
    } else {
      status.value = 'Risposta inattesa dall’API.'
    }
  } catch {
    status.value = 'API non raggiungibile.'
  }
}

const fetchProfile = async () => {
  if (!token.value) {
    user.value = null
    return
  }
  try {
    const res = await fetch('/api/v1/users/me', {
      headers: {
        Authorization: `Bearer ${token.value}`
      }
    })
    if (res.ok) {
      user.value = await res.json()
    } else {
      logout()
    }
  } catch {
    logout()
  }
}

const handleSubmit = async () => {
  errorMessage.value = ''
  successMessage.value = ''
  isLoading.value = true

  const endpoint = mode.value === 'login' ? '/api/v1/auth/login' : '/api/v1/auth/register'
  const payload = mode.value === 'login' 
    ? { email: email.value, password: password.value }
    : { email: email.value, password: password.value, role: role.value }

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    const data = await res.json()

    if (!res.ok) {
      errorMessage.value = data.message || "Si è verificato un errore durante l'operazione."
      isLoading.value = false
      return
    }

    if (mode.value === 'login') {
      token.value = data.token
      user.value = data.user
      localStorage.setItem('token', data.token)
      successMessage.value = 'Accesso effettuato con successo!'
    } else {
      successMessage.value = 'Registrazione completata! Puoi ora accedere.'
      mode.value = 'login'
    }
    password.value = ''
  } catch {
    errorMessage.value = 'Impossibile contattare il server. Riprova più tardi.'
  } finally {
    isLoading.value = false
  }
}

const logout = () => {
  token.value = ''
  user.value = null
  localStorage.removeItem('token')
  successMessage.value = 'Disconnessione effettuata.'
}

onMounted(() => {
  checkHealth()
  if (token.value) {
    fetchProfile()
  }
})
</script>

<template>
  <main class="container">
    <header class="header">
      <h1>Facciamo Trento</h1>
      <p class="health-status" role="status">{{ status }}</p>
    </header>

    <!-- Utente Autenticato -->
    <section v-if="user" class="card profile-card">
      <h2>Benvenuto, {{ user.email }}!</h2>
      <p><strong>Ruolo:</strong> <span class="badge">{{ user.role }}</span></p>
      <p><strong>ID Utente:</strong> <code>{{ user.id }}</code></p>
      <div class="actions">
        <button class="btn btn-secondary" @click="logout">Esci (Logout)</button>
      </div>
    </section>

    <!-- Utente Non Autenticato (Mockup MU-07) -->
    <section v-else class="card auth-card">
      <h2>{{ mode === 'login' ? 'Accedi per continuare' : 'Crea un nuovo account' }}</h2>

      <div v-if="errorMessage" class="alert alert-error" role="alert">
        {{ errorMessage }}
      </div>
      <div v-if="successMessage" class="alert alert-success" role="status">
        {{ successMessage }}
      </div>

      <form @submit.prevent="handleSubmit" class="auth-form">
        <div class="form-group">
          <label for="email">Indirizzo email</label>
          <input
            id="email"
            v-model="email"
            type="email"
            required
            placeholder="mario.rossi@example.com"
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            required
            minlength="8"
            placeholder="Almeno 8 caratteri"
          />
        </div>

        <div v-if="mode === 'register'" class="form-group">
          <label for="role">Ruolo</label>
          <select id="role" v-model="role">
            <option value="citizen">Cittadino</option>
            <option value="operator">Operatore comunale</option>
          </select>
        </div>

        <button type="submit" class="btn btn-primary" :disabled="isLoading">
          {{ isLoading ? 'Elaborazione in corso…' : (mode === 'login' ? 'Accedi' : 'Registrati') }}
        </button>
      </form>

      <div class="toggle-mode">
        <p v-if="mode === 'login'">
          Non hai ancora un account?
          <button class="btn-link" @click="mode = 'register'; errorMessage = ''; successMessage = ''">
            Crea Account
          </button>
        </p>
        <p v-else>
          Hai già un account?
          <button class="btn-link" @click="mode = 'login'; errorMessage = ''; successMessage = ''">
            Accedi
          </button>
        </p>
      </div>
    </section>
  </main>
</template>

<style scoped>
.container {
  max-width: 480px;
  margin: 2rem auto;
  padding: 1.5rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: #2c3e50;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.health-status {
  font-size: 0.9rem;
  color: #666;
}

.card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
  margin-top: 1rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-group label {
  font-size: 0.9rem;
  font-weight: 600;
}

.form-group input,
.form-group select {
  padding: 0.6rem;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
  font-size: 1rem;
}

.btn {
  padding: 0.75rem 1rem;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-primary {
  background-color: #2563eb;
  color: white;
}

.btn-primary:hover {
  background-color: #1d4ed8;
}

.btn-secondary {
  background-color: #ef4444;
  color: white;
}

.btn-secondary:hover {
  background-color: #dc2626;
}

.btn-link {
  background: none;
  border: none;
  color: #2563eb;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  padding: 0;
}

.alert {
  padding: 0.75rem;
  border-radius: 4px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.alert-error {
  background-color: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.alert-success {
  background-color: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.toggle-mode {
  text-align: center;
  margin-top: 1.5rem;
  font-size: 0.9rem;
}

.badge {
  background-color: #e0f2fe;
  color: #0369a1;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-weight: 600;
}
</style>
