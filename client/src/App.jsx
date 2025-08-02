import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'

// Importation des Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import PrivateRoute from './components/PrivateRoute'

// Importation des Pages
import Home from './pages/Home'
import SignIn from './pages/Sign-in'
import User from './pages/User'

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchUserProfile } from './store/authSlice'

function App() {
  const dispatch = useDispatch()
  const { token } = useSelector((state) => state.auth)

  useEffect(() => {
    if (token) {
      dispatch(fetchUserProfile())
    }
  }, [dispatch, token])

  return (
    <>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route 
          path="/sign-in" 
          element={token ? <Navigate to="/user" replace /> : <SignIn />} 
        />
        <Route 
          path="/user" 
          element={
            <PrivateRoute>
              <User />
            </PrivateRoute>
          } 
        />
      </Routes>
      <Footer />
    </BrowserRouter>
    </>
  )
}

export default App