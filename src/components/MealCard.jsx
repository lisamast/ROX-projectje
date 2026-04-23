import styles from './MealCard.module.css'

export default function MealCard({ meal, index }) {
  return (
    <div className={styles.card} style={{ animationDelay: `${index * 0.07}s` }}>
      {meal.strMealThumb ? (
        <img
          className={styles.image}
          src={`${meal.strMealThumb}/preview`}
          alt={meal.strMeal}
          loading="lazy"
        />
      ) : (
        <div className={styles.imagePlaceholder}>🍽</div>
      )}
      <div className={styles.body}>
        <h2 className={styles.name}>{meal.strMeal}</h2>
        {meal.strArea && <p className={styles.area}>{meal.strArea}</p>}
        {meal.strCategory && (
          <span className={styles.tag}>{meal.strCategory}</span>
        )}
      </div>
    </div>
  )
}
