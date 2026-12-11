import useApi from '../useApi'

export default function ManageUsers() {
  const { data = [], loading, error } = useApi('/uses')

  return (
    <>
      <header className="top"><h1>Manage Users</h1></header>
      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      {data.length > 0 && (
        <div className="card scroll">
          <table>
            <thead><tr><th>Name</th><th>Email</th><th>Age</th><th>Height (cm)</th><th>Weight (kg)</th><th>Role</th></tr></thead>
            <tbody>
              {data.map((u) => (
                <tr key={u._id}>
                  <td>{u.name}</td><td>{u.email}</td><td>{u.Age}</td><td>{u.height}</td><td>{u.weight}</td><td>{u.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  )
}
