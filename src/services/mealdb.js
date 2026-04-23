const BASE = 'https://www.themealdb.com/api/json/v1/1'

async function fetchJSON(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

export async function fetchAreas() {
  const data = await fetchJSON(`${BASE}/list.php?a=list`)
  return (data.meals || []).map(m => m.strArea)
}

export async function fetchCategories() {
  const data = await fetchJSON(`${BASE}/list.php?c=list`)
  return (data.meals || []).map(m => m.strCategory)
}

export async function fetchMealPool(area, category) {
  if (!area && !category) {
    const letters = shuffle('abcdefghijklmnopqrstuvwxyz'.split('')).slice(0, 4)
    const results = await Promise.all(
      letters.map(l => fetchJSON(`${BASE}/search.php?f=${l}`))
    )
    return results.flatMap(r => r.meals || [])
  }
  if (area && !category) {
    const data = await fetchJSON(`${BASE}/filter.php?a=${encodeURIComponent(area)}`)
    return data.meals || []
  }
  if (!area && category) {
    const data = await fetchJSON(`${BASE}/filter.php?c=${encodeURIComponent(category)}`)
    return data.meals || []
  }
  const [byArea, byCategory] = await Promise.all([
    fetchJSON(`${BASE}/filter.php?a=${encodeURIComponent(area)}`),
    fetchJSON(`${BASE}/filter.php?c=${encodeURIComponent(category)}`),
  ])
  const areaIds = new Set((byArea.meals || []).map(m => m.idMeal))
  return (byCategory.meals || []).filter(m => areaIds.has(m.idMeal))
}

export function pick3(pool, exclude = []) {
  const excludeIds = new Set(exclude.map(m => m.idMeal))
  const available = pool.filter(m => !excludeIds.has(m.idMeal))
  const source = available.length >= 3 ? available : pool
  return shuffle(source).slice(0, 3)
}