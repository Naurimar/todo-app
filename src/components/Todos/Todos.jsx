import React, { useEffect, useState } from 'react'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../../api/todosService'
import TodoItem from './TodoItem' //se agrego el import como requisito
import TodoForm from '../TodoForm/TodoForm' //se agrego para el formulario

export default function Todos() {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    let mounted = true
    async function load() {
      setLoading(true) // indicador de carga
      setError(null) // manejo de error
      try {
        const data = await fetchTodos(10)
        if (mounted) setTodos(data)
      } catch (err) { // manejo de error
        setError(err.message) // capturar error
      } finally {
        if (mounted) setLoading(false) // finalizar indicador de carga
      }
    }
    load()
    return () => (mounted = false)
  }, [])

  const handleCreate = async (payload) => {
    setLoading(true)
    try {
      const created = await createTodo(payload)
      setTodos(prev => [created, ...prev])
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleToggle = async (todo) => {
    const updatedPayload = { completed: !todo.completed }
    try {
      const updated = await updateTodo(todo.id, updatedPayload)
      setTodos(prev => prev.map(t => (t.id === todo.id ? { ...t, ...updated } : t)))
    } catch (err) {
      setError(err.message)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteTodo(id)
      setTodos(prev => prev.filter(t => t.id !== id))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <section>
      <h2>Todos</h2>
      <TodoForm onCreate={handleCreate} />
      {loading && <p>Cargo datos...</p>}
      {error && <p className="error">Error: {error}</p>}
      <ul className="todos-list">
        {todos.map(todo => (
          <TodoItem key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} /> // se pasa onDelete como prop
        ))}
      </ul>
      {!loading && todos.length === 0 && <p>No hay tareas disponibles.</p>} // mensaje si no hay tareas
    </section>
  )
}
