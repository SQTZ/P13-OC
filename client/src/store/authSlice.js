import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

// Action asynchrone pour la connexion
export const loginUser = createAsyncThunk(
  'auth/login',
  async (credentials) => {
    const response = await fetch('http://localhost:3001/api/v1/user/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    })
    
    if (!response.ok) {
      throw new Error('Login failed')
    }
    
    const data = await response.json()
    // Stocker le token dans le localStorage
    localStorage.setItem('token', data.body.token)
    return data.body
  }
)

// Action asynchrone pour récupérer le profil utilisateur
export const fetchUserProfile = createAsyncThunk(
  'auth/profile',
  async (_, { getState }) => {
    const { token } = getState().auth
    const response = await fetch('http://localhost:3001/api/v1/user/profile', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    })

    if (!response.ok) {
      throw new Error('Failed to fetch profile')
    }

    const data = await response.json()
    return data.body
  }
)

// Action asynchrone pour mettre à jour le profil utilisateur
export const updateUserProfile = createAsyncThunk(
  'auth/updateProfile',
  async (userData, { getState }) => {
    const { token } = getState().auth
    const response = await fetch('http://localhost:3001/api/v1/user/profile', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(userData),
    })

    if (!response.ok) {
      throw new Error('Failed to update profile')
    }

    const data = await response.json()
    return data.body
  }
)

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: localStorage.getItem('token'),
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    error: null,
  },
  reducers: {
    logout: (state) => {
      state.user = null
      state.token = null
      localStorage.removeItem('token')
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.token = action.payload.token
        state.error = null
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.user = action.payload
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.error = action.error.message
        // Si l'erreur est due à un token invalide, on déconnecte l'utilisateur
        if (action.error.message.includes('401')) {
          state.token = null
          state.user = null
          localStorage.removeItem('token')
        }
      })
      .addCase(updateUserProfile.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.user = action.payload
        state.error = null
      })
      .addCase(updateUserProfile.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.error.message
      })
  },
})

export const { logout } = authSlice.actions
export default authSlice.reducer