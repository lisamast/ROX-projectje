import FilterBar from './components/FilterBar'
import MealGrid from './components/MealGrid'
import { useFoodPicker } from './hooks/useFoodPicker'
import styles from './App.module.css'

export default function App() {
  const {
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
    poolSize,
  } = useFoodPicker()

  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.title}>Wat eten we?</h1>
        <p className={styles.subtitle}>
          Laat je verrassen — kies je filters en ontdek iets lekkers.
        </p>
      </header>

      <FilterBar
        areas={areas}
        categories={categories}
        selectedArea={selectedArea}
        selectedCategory={selectedCategory}
        onAreaChange={setSelectedArea}
        onCategoryChange={setSelectedCategory}
        disabled={filtersLoading || loading}
      />

      <MealGrid meals={meals} loading={loading} error={error} />

      {poolSize > 3 && (
        <p className={styles.poolInfo}>{poolSize} gerechten gevonden</p>
      )}

      <button
        className={styles.refreshBtn}
        onClick={refresh}
        disabled={loading || meals.length === 0}
      >
        Andere suggesties
      </button>
    </main>
  )
}
