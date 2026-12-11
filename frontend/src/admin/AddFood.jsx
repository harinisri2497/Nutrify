import { useState } from 'react'
import { api } from '../api'

const numbers = [
  ['servingSize', 'Serving size'], ['calories', 'Calories (kcal)'], ['protein', 'Protein (g)'],
  ['carbs', 'Carbs (g)'], ['fiber', 'Fiber (g)'], ['sugar', 'Sugar (g)'],
  ['saturatedFats', 'Saturated fats (g)'], ['cholestrol', 'Cholesterol (mg)'], ['sodium', 'Sodium (mg)'],
  ['potassium', 'Potassium (mg)'], ['vitaminC', 'Vitamin C (mg)'], ['calcium', 'Calcium (mg)'], ['iron', 'Iron (mg)'],
]

export default function AddFood() {
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    const form = e.target
    const food = Object.fromEntries(new FormData(form))
    for (const [key] of numbers) food[key] = Number(food[key])
    setBusy(true)
    setMessage('')
    setError('')
    try {
      await api('/addnew', food)
      setMessage(`${food.name} was added.`)
      form.reset()
    } catch (err) {
      setError(err.message)
    }
    setBusy(false)
  }

  return (
    <>
      <header className="top"><h1>Add Food</h1></header>
      <form className="card food-form" onSubmit={submit}>
        <label>Name<input name="name" required minLength={3} /></label>
        <label>Image URL<input name="image" type="url" required /></label>
        <label>Category
          <select name="category" required>
            <option>Fruits</option>
            <option>Indian Dishes</option>
            <option>Grains</option>
          </select>
        </label>
        <label>Food type
          <select name="foodType" required>
            <option>Vegetarian</option>
            <option>Non-Vegetarian</option>
          </select>
        </label>
        <label>Serving unit<input name="servingUnit" defaultValue="g" required /></label>
        {numbers.map(([key, label]) => (
          <label key={key}>{label}
            <input name={key} type="number" step="any" min={key === 'servingSize' ? 1 : 0} defaultValue={key === 'servingSize' ? 100 : ''} required />
          </label>
        ))}
        <button disabled={busy}>{busy ? 'Saving…' : 'Add Food'}</button>
        {message && <p className="success" role="status">{message}</p>}
        {error && <p className="error" role="alert">{error}</p>}
      </form>
    </>
  )
}
