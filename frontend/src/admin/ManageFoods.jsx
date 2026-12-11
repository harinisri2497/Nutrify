import { Link } from 'react-router-dom'
import useApi from '../useApi'

const columns = ['name', 'category', 'foodType', 'servingSize', 'servingUnit', 'calories', 'protein', 'carbs', 'fiber', 'sugar', 'saturatedFats', 'cholestrol', 'sodium', 'potassium', 'vitaminC', 'calcium', 'iron']

export default function ManageFoods() {
  const { data = [], loading, error } = useApi('/foods')

  return (
    <>
      <header className="top">
        <h1>Manage Foods</h1>
        <Link to="/admin/add-food">+ Add Food</Link>
      </header>
      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      {!loading && !error && data.length === 0 && <p className="card">No foods yet.</p>}
      {data.length > 0 && (
        <div className="card scroll">
          <table>
            <thead><tr><th>Image</th>{columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {data.map((food) => (
                <tr key={food._id}>
                  <td><img className="thumb" src={food.image} alt={food.name} /></td>
                  {columns.map((c) => <td key={c}>{food[c]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
