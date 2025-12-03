const API_URL = 'https://jsonplaceholder.typicode.com/todos' // ejemplo público; sustituye si tienes otra API

export async function fetchTodos(limit = 20) {
  const res = await fetch(`${API_URL}?_limit=${limit}`) // obtener lista de todos con límite
  if (!res.ok) throw new Error('Error fetching todos')
  return res.json()
}

export async function createTodo(payload) {
  const res = await fetch(API_URL, { // crear nuevo todo
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Error creating todo')
  return res.json()
}

export async function updateTodo(id, payload) {
  const res = await fetch(`${API_URL}/${id}`, { // actualizar todo existente
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload)
  })
  if (!res.ok) throw new Error('Error updating todo')
  return res.json()
}

export async function deleteTodo(id) {
  const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' }) // eliminar todo por id
  if (!res.ok) throw new Error('Error deleting todo')
  return { id }
}
