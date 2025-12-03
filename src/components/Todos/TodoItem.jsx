import React from 'react'

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (

    <li className={`todo-item ${todo.completed ? 'done' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo)}
        />

        <span>{todo.title}</span>
      </label>

      <button onClick={() => onDelete(todo.id)} aria-label={`Eliminar ${todo.title}`}>Eliminar</button> // requisito: agregar botón eliminar
    </li>
  )
}
