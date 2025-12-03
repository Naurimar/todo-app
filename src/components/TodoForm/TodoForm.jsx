import React, { useState } from 'react'

export default function TodoForm({ onCreate }) {
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!title.trim()) {
      setError('El título es obligatorio.')
      return
    }
    const newTodo = { title: title.trim(), completed: false, userId: 1 }
    onCreate(newTodo)
    console.log('Formulario envió:', newTodo) // requisito: mostrar en consola lo capturado
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Nueva tarea"
        aria-label="Título todo"
      />
      <button type="submit">Agregar</button> // requisito: botón para agregar
      {error && <p className="form-error">{error}</p>}
    </form>
  )
}
