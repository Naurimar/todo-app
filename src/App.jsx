import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import TodosPage from './pages/TodosPage'
import Register from './pages/Register'

export default function App() {
  return (
    <div className="app">
      <nav className="nav">
        <Link to="/">Home</Link> | <Link to="/todos">Todos</Link> | <Link to="/registro">Registro</Link>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={<TodosPage />} />
          <Route path="/registro" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}
