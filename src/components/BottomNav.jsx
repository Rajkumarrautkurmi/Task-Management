import { ListChecks, CalendarBlank, Target, Gear } from 'phosphor-react'
import styles from './BottomNav.module.css'

function BottomNav({ currentTab, onTabChange }) {
    const tabs = [
        { id: 'tasks', label: 'Tasks', icon: ListChecks },
        { id: 'calendar', label: 'Calendar', icon: CalendarBlank },
        { id: 'focus', label: 'Focus', icon: Target },
        { id: 'settings', label: 'Settings', icon: Gear },
    ]

    return (
        <nav className={styles.nav}>
            {tabs.map(tab => {
                const Icon = tab.icon
                return (
                    <button
                        key={tab.id}
                        className={`${styles.navItem} ${currentTab === tab.id ? styles.active : ''}`}
                        onClick={() => onTabChange(tab.id)}
                        aria-label={tab.label}
                    >
                        <Icon size={28} weight={currentTab === tab.id ? "fill" : "regular"} />
                        <span className={styles.label}>{tab.label}</span>
                    </button>
                )
            })}
        </nav>
    )
}

export default BottomNav
