import MealCard from './MealCard'
import styles from './MealGrid.module.css'

function SkeletonCard() {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skeletonImg} />
      <div className={styles.skeletonBody}>
        <div className={styles.skeletonLine} />
        <div className={`${styles.skeletonLine} ${styles.short}`} />
      </div>
    </div>
  )
}

export default function MealGrid({ meals, loading, error }) {
  if (error) {
    return (
      <div className={styles.grid}>
        <div className={styles.empty}>
          <span>{error}</span>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className={styles.grid}>
        <SkeletonCard />
        <SkeletonCard />
        <SkeletonCard />
      </div>
    )
  }

  if (!meals || meals.length === 0) {
    return (
      <div className={styles.grid}>
        <div className={styles.empty}>
          <span>Geen gerechten gevonden</span>
          <span className={styles.emptyHint}>Probeer andere filters</span>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.grid}>
      {meals.map((meal, i) => (
        <MealCard key={meal.idMeal} meal={meal} index={i} />
      ))}
    </div>
  )
}
