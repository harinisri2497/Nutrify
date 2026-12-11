import { useState } from 'react'
import { api } from '../api'
import useApi from '../useApi'

const main = [['calories', 'Calories', 'kcal'], ['protein', 'Protein', 'g'], ['carbs', 'Carbs', 'g'], ['fiber', 'Fiber', 'g']]
const more = [['sugar', 'Sugar', 'g'], ['saturatedFats', 'Saturated fat', 'g'], ['cholestrol', 'Cholesterol', 'mg'], ['sodium', 'Sodium', 'mg'], ['potassium', 'Potassium', 'mg'], ['vitaminC', 'Vitamin C', 'mg'], ['calcium', 'Calcium', 'mg'], ['iron', 'Iron', 'mg']]

function FoodCard({ food }) {
  const [quantity, setQuantity] = useState(food.servingSize)
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [broken, setBroken] = useState(false)
  const { name, image, servingSize, servingUnit } = food

  async function track(e) {
    e.preventDefault()
    setSaving(true)
    try {
      await api('/add', { foodId: food._id, quantity: Number(quantity) })
      setMessage('Food tracked ✓')
    } catch (err) {
      setMessage(err.message)
    }
    setSaving(false)
  }

  const list = (rows) => (
    <dl>
      {rows.map(([key, label, unit]) => (
        <div key={key}><dt>{label}</dt><dd>{food[key]} {unit}</dd></div>
      ))}
    </dl>
  )

  return (
    <article className="card food">
      {image && !broken
        ? <img src={image} alt={name} onError={() => setBroken(true)} />
        : <div className="no-image">{name?.[0]}</div>}
      <h3>{name}</h3>
      <small>{food.category}, {food.foodType}. Per {servingSize} {servingUnit}</small>
      {list(main)}
      <details><summary>More nutrients</summary>{list(more)}</details>
      <form onSubmit={track}>
        <input type="number" min="1" required aria-label={`Quantity in ${servingUnit}`} value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        <span>{servingUnit}</span>
        <button disabled={saving}>Track Food</button>
      </form>
      <p role="status">{message}</p>
    </article>
  )
}

export default function Foods() {
  const { data = [], loading, error } = useApi('/foods')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const list = data.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) && (!category || f.category === category))

  return (
    <>
      <header className="top">
        <h1>Food Library</h1>
        <select aria-label="Category" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All categories</option>
          <option>Fruits</option>
          <option>Indian Dishes</option>
          <option>Grains</option>
        </select>
        <input placeholder="Search food" value={search} onChange={(e) => setSearch(e.target.value)} />
      </header>
      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && list.length === 0 && <p className="card">No foods found.</p>}
      <div className="grid">{list.map((f) => <FoodCard key={f._id} food={f} />)}</div>
    </>
  )
}
