import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import useLocalStorage from '../../hooks/useLocalStorage'

const UseStateDemo = () => {
  const [count, setCount] = useState(0)
  const [age, setAge] = useState(15)
  const [text, setText] = useState('')
  // Custom hook: todos persist across reloads. Generics -> useLocalStorage<string[]>
  const [todos, setTodos] = useLocalStorage<string[]>('todos', [])

  // Functional update: safer than `setCount(count + 1)` because it never uses a stale value.
  const handleIncrement = () => setCount((c) => c + 1)
  const handleDecrement = () => setCount((c) => c - 1)
  const handleAgeIncrement = () => setAge((a) => a + 5)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => setText(e.target.value)

  const addTodo = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return
    // Array state: always create a NEW array instead of mutating with push()
    setTodos((prev) => [...prev, text.trim()])
    setText('')
  }

  const removeTodo = (index: number) =>
    setTodos((prev) => prev.filter((_, i) => i !== index))

  return (
    <div className="demo">
      <h2>useState</h2>

      <section className="card">
        <h3>Numbers</h3>
        <p>Count: {count} · Age: {age}</p>
        <div className="row">
          <button onClick={handleDecrement}>-1</button>
          <button onClick={handleIncrement}>+1</button>
          <button onClick={handleAgeIncrement}>Age +5</button>
        </div>
      </section>

      <section className="card">
        <h3>Array state (persisted to localStorage)</h3>
        <form onSubmit={addTodo} className="row">
          <input value={text} onChange={handleChange} placeholder="Add a todo" />
          <button type="submit">Add</button>
        </form>
        <ul>
          {todos.map((todo, i) => (
            <li key={i}>
              {todo}{' '}
              <button className="link" onClick={() => removeTodo(i)}>
                remove
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default UseStateDemo
