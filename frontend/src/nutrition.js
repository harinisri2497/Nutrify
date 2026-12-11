// Nutrition values in a food belong to its servingSize (for example 100 g)
export const amount = (entry, key) => {
  const food = entry.foodId
  return ((food?.[key] || 0) * entry.quantity) / (food?.servingSize || 100)
}

export const total = (entries, key) =>
  Math.round(entries.reduce((sum, e) => sum + amount(e, key), 0) * 10) / 10

// Today as YYYY-MM-DD in local time
export function today() {
  const d = new Date()
  return new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}
