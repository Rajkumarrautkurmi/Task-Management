import styles from './FilterBar.module.css'

function FilterBar({ currentFilter, onFilterChange, counts }) {
    const filters = [
        { id: 'all', label: 'All', count: counts.all },
        { id: 'pending', label: 'Pending', count: counts.pending },
        { id: 'completed', label: 'Completed', count: counts.completed },
        { id: 'personal', label: 'Personal', count: 0 }, // Mock
    ]

    return (
        <div className={styles.filterBar}>
            {filters.map(filter => (
                <button
                    key={filter.id}
                    className={`${styles.filterBtn} ${currentFilter === filter.id ? styles.active : ''}`}
                    onClick={() => onFilterChange(filter.id)}
                >
                    {filter.label} <span className={styles.count}>{filter.count}</span>
                </button>
            ))}
        </div>
    )
}

export default FilterBar
