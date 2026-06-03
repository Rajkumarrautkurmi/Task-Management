import { useState } from 'react'
import { X, CalendarBlank } from 'phosphor-react'
import styles from './AddTaskModal.module.css'

function AddTaskModal({ isOpen, onClose, onAdd }) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priority, setPriority] = useState('low')
    const [dueDate, setDueDate] = useState(new Date().toISOString().split('T')[0])

    if (!isOpen) return null

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim()) return

        onAdd({ title, description, priority, dueDate })
        setTitle('')
        setDescription('')
        setPriority('low')
        setDueDate(new Date().toISOString().split('T')[0])
        onClose()
    }

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <X size={24} />
                    </button>
                    <h2>Create New Task</h2>
                    <button
                        type="button"
                        className={styles.clearBtn}
                        onClick={() => { setTitle(''); setDescription(''); }}
                    >
                        Clear
                    </button>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                        <label>TASK TITLE</label>
                        <input
                            type="text"
                            placeholder="Enter task title..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className={styles.input}
                            autoFocus
                        />
                    </div>

                    <div className={styles.field}>
                        <label>Optional Description</label>
                        <textarea
                            placeholder="Add more details here..."
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            className={styles.textarea}
                            rows={4}
                        />
                    </div>

                    <div className={styles.field}>
                        <label>Priority</label>
                        <div className={styles.priorityGroup}>
                            {['low', 'medium', 'high'].map((p) => (
                                <button
                                    key={p}
                                    type="button"
                                    className={`${styles.priorityBtn} ${priority === p ? styles.activePriority : ''}`}
                                    onClick={() => setPriority(p)}
                                >
                                    {p.charAt(0).toUpperCase() + p.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className={styles.field}>
                        <label>Due Date</label>
                        <input
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                            className={styles.input}
                        />
                    </div>

                    <button type="submit" className={styles.submitBtn} disabled={!title.trim()}>
                        Save Task
                    </button>
                </form>
            </div>
        </div>
    )
}

export default AddTaskModal
