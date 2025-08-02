import { BrowserRouter, Routes, Route } from 'react-router-dom'

// Importation des Components
import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Importation des Pages
import Home from './pages/Home'
import SignIn from './pages/Sign-in'
import User from './pages/User'

function App() {
  return (
    <>
    <Navbar />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/user" element={<User />} />
      </Routes>
    </BrowserRouter>
    <Footer />
    </>
  )
}

export default App