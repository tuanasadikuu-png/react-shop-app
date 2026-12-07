
import { Routes, route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Products from './pages/Products.jsx'
import NotFound from './pages/NotFound.jsx'
import Card from './pages/Card.jsx'


function App() {


  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1>Navbar</h1>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<Products />} />
        <Route path="/*" element={<NotFound />} />
        <Route path="/card" element={<Card />} />
      </Routes>
    </div>
  )
}

export default App
