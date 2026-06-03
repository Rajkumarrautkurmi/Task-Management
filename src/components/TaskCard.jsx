import { useState } from 'react'
import { Check, DotsThreeVertical, Trash, PencilSimple } from 'phosphor-react'
import styles from './TaskCard.module.css'

function TaskCard({ task, onToggle, onDelete, onEdit }) {
    const [showMenu, setShowMenu] = useState(false)

    const priorityColors = {
        low: 'var(--priority-low)',
        medium: 'var(--priority-medium)',
        high: 'var(--priority-high)',
    }

    // Handle outside click to close menu could be added here

    return (
        <div className={`${styles.card} ${task.completed ? styles.completed : ''}`}>
            <div className={styles.left}>
                <button
                    className={`${styles.checkbox} ${task.completed ? styles.checked : ''}`}
                    onClick={() => onToggle(task.id)}
                >
                    {task.completed && <Check size={14} weight="bold" color="white" />}
                </button>
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{task.title}</h3>
                {task.description && <p className={styles.description}>{task.description}</p>}

                <div className={styles.meta}>
                    {task.priority && (
                        <span
                            className={styles.priorityBadge}
                            style={{
                                color: priorityColors[task.priority],
                                backgroundColor: `${priorityColors[task.priority]}15`
                            }}
                        >
                            {task.priority === 'high' ? 'URGENT' : task.priority.toUpperCase()}
                        </span>
                    )}
                    {task.dueDate && <span className={styles.dueDate}>{task.dueDate}</span>}
                </div>
            </div>

            <div className={styles.actions}>
                <button
                    className={styles.menuBtn}
                    onClick={() => setShowMenu(!showMenu)}
                >
                    <DotsThreeVertical size={24} weight="bold" />
                </button>

                {showMenu && (
                    <div className={styles.menu}>
                        <button onClick={() => { onEdit(task); setShowMenu(false) }} className={styles.menuItem}>
                            <PencilSimple size={16} /> Edit
                        </button>
                        <button onClick={() => onDelete(task.id)} className={`${styles.menuItem} ${styles.delete}`}>
                            <Trash size={16} /> Delete
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default TaskCard
