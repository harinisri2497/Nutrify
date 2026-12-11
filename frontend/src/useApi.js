import { useEffect, useState } from 'react'
import { api } from './api'

// Loads data from a GET endpoint
export default function useApi(path) {
  const [state, setState] = useState({ loading: true })
  useEffect(() => {
    let active = true
    setState({ loading: true })
    api(path)
      .then((data) => active && setState({ data }))
      .catch((e) => active && setState({ error: e.message }))
    return () => { active = false }
  }, [path])
  return state
}
