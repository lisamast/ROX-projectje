import styles from './FilterBar.module.css'

export default function FilterBar({
  areas,
  categories,
  selectedArea,
  selectedCategory,
  onAreaChange,
  onCategoryChange,
  disabled,
}) {
  return (
    <div className={styles.filters}>
      <div className={styles.group}>
        <label className={styles.label} htmlFor="area-select">Keuken</label>
        <select
          id="area-select"
          className={styles.select}
          value={selectedArea}
          onChange={e => onAreaChange(e.target.value)}
          disabled={disabled}
        >
          <option value="">Alle keukens</option>
          {areas.map(a => (
            <option key={a} value={a}>{a}</option>
          ))}
        </select>
      </div>

      <div className={styles.group}>
        <label className={styles.label} htmlFor="cat-select">Categorie</label>
        <select
          id="cat-select"
          className={styles.select}
          value={selectedCategory}
          onChange={e => onCategoryChange(e.target.value)}
          disabled={disabled}
        >
          <option value="">Alle categorieën</option>
          {categories.map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
    </div>
  )
}
