import { useState, useEffect, useCallback } from 'react'
import { fetchAreas, fetchCategories, fetchMealPool, pick3 } from '../services/mealdb'

export function useFoodPicker() {
  const [areas, setAreas] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedArea, setSelectedArea] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  const [pool, setPool] = useState([])
  const [meals, setMeals] = useState([])
  const [lastShown, setLastShown] = useState([])

  const [loading, setLoading] = useState(false)
  const [filtersLoading, setFiltersLoading] = useState(true)
  const [error, setError] = useState(null)

  // Laad filters éénmalig bij mounten
  useEffect(() => {
    Promise.all([fetchAreas(), fetchCategories()])
      .then(([a, c]) => {
        setAreas(a)
        setCategories(c)
        setFiltersLoading(false)
      })
      .catch(() => setFiltersLoading(false))
  }, [])

  // Laad een nieuwe pool zodra een filter verandert
  const loadPool = useCallback(async () => {
    setLoading(true)
    setError(null)
    setLastShown([])
    try {
      const newPool = await fetchMealPool(selectedArea, selectedCategory)
      setPool(newPool)
      const picks = pick3(newPool, [])
      setMeals(picks)
      setLastShown(picks)
    } catch {
      setError('Kon geen gerechten laden. Controleer je verbinding.')
      setMeals([])
    } finally {
      setLoading(false)
    }
  }, [selectedArea, selectedCategory])

  useEffect(() => {
    if (!filtersLoading) loadPool()
  }, [selectedArea, selectedCategory, filtersLoading])

  // Pik 3 nieuwe resultaten uit de bestaande pool
  const refresh = useCallback(() => {
    const picks = pick3(pool, lastShown)
    setMeals(picks)
    setLastShown(picks)
  }, [pool, lastShown])

  return {
    areas,
    categories,
    selectedArea,
    setSelectedArea,
    selectedCategory,
    setSelectedCategory,
    meals,
    loading,
    filtersLoading,
    error,
    refresh,
    poolSize: pool.length,
  }
}
