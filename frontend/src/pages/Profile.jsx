import useApi from '../useApi'

export default function Profile() {
  const { data, loading, error } = useApi('/profile')
  return (
    <>
      <header className="top"><h1>Profile</h1></header>
      {loading && <p>Loading…</p>}
      {error && <p className="error">{error}</p>}
      {data && (
        <dl className="card profile">
          {[['Name', data.name], ['Email', data.email], ['Age', data.Age], ['Height (cm)', data.height], ['Weight (kg)', data.weight]].map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value ?? '–'}</dd></div>
          ))}
        </dl>
      )}
    </>
  )
}
