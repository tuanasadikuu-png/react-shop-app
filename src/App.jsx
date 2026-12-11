
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import NotFound from './pages/NotFound'
import Card from './pages/Card'
import Navbar from './components/Navbar'


function App() {


  return (
    <div className="flex flex-col bg-slate-50 text-slate-900 min-h-screen">
      <Navbar />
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
