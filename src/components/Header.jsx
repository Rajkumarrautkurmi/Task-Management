import { Bell } from 'phosphor-react'
import FilterBar from './FilterBar'
import styles from './Header.module.css'

function Header({ counts, currentFilter, onFilterChange }) {
    // Mock user for now
    const userName = "Alex"
    const remainingTasks = counts.pending

    return (
        <header className={styles.header}>
            <div className={styles.topRow}>
                <div className={styles.greeting}>
                    <div className={styles.avatar}>
                        <UserIconStub />
                    </div>
                    <div>
                        <h1 className={styles.title}>Good morning, {userName}.</h1>
                        <p className={styles.subtitle}>{remainingTasks} tasks remaining for today.</p>
                    </div>
                </div>
                <button className={styles.bellBtn}>
                    <Bell size={24} weight="fill" />
                </button>
            </div>

            <div className={styles.filterWrapper}>
                <FilterBar
                    currentFilter={currentFilter}
                    onFilterChange={onFilterChange}
                    counts={counts}
                />
            </div>
        </header>
    )
}

function UserIconStub() {
    return (
        <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="20" cy="20" r="20" fill="#DBEAFE" />
            <path d="M20 10C17.2386 10 15 12.2386 15 15C15 17.7614 17.2386 20 20 20C22.7614 20 25 17.7614 25 15C25 12.2386 22.7614 10 20 10ZM12.0298 28.1633C12.4419 25.5265 14.6865 23.5 17.3636 23.5H22.6364C25.3135 23.5 27.5581 25.5265 27.9702 28.1633C28.1565 29.3556 27.2348 30.5 26.0286 30.5H13.9714C12.7652 30.5 11.8435 29.3556 12.0298 28.1633Z" fill="#2563EB" />
        </svg>
    )
}

export default Header
