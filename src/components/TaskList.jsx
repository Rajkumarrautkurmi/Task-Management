import { ClipboardText } from 'phosphor-react'
import TaskCard from './TaskCard'
import styles from './TaskList.module.css'

function TaskList({ tasks, onToggle, onDelete, onEdit }) {
    if (tasks.length === 0) {
        return (
            <div className={styles.emptyState}>
                <div className={styles.illustration}>
                    <ClipboardText size={120} weight="thin" color="#ccc" />
                </div>
                <h3 className={styles.emptyTitle}>No tasks yet.</h3>
                <p className={styles.emptyText}>Start your day by adding your first task and stay organized.</p>
                <button className={styles.emptyBtn} onClick={() => onEdit(null)}>
                    + Add Task
                </button>
            </div>
        )
    }

    return (
        <div className={styles.list}>
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    onToggle={onToggle}
                    onDelete={onDelete}
                    onEdit={onEdit}
                />
            ))}
        </div>
    )
}

export default TaskList
