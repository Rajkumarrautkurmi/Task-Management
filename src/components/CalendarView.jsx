import { useState, useEffect } from 'react'
import { CaretLeft, CaretRight } from 'phosphor-react'
import styles from './CalendarView.module.css'

import TaskCard from './TaskCard'

function CalendarView({ tasks = [], onToggle, onDelete, onEdit }) {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [selectedDate, setSelectedDate] = useState(new Date())

    const getDaysInMonth = (year, month) => {
        return new Date(year, month + 1, 0).getDate()
    }

    const getFirstDayOfMonth = (year, month) => {
        return new Date(year, month, 1).getDay()
    }

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
    }

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
    }

    const handleDateClick = (day) => {
        setSelectedDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), day))
    }

    const selectedTasks = tasks.filter(task => {
        // Compare dates (ignoring time)
        // task.dueDate is YYYY-MM-DD string from input, or fallback to createdAt
        const taskDate = task.dueDate ? new Date(task.dueDate) : new Date(task.createdAt)
        return taskDate.toDateString() === selectedDate.toDateString()
    })

    const renderDays = () => {
        const daysInMonth = getDaysInMonth(currentDate.getFullYear(), currentDate.getMonth())
        const firstDay = getFirstDayOfMonth(currentDate.getFullYear(), currentDate.getMonth())
        const days = []

        // Padding for empty slots before first day
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className={styles.emptyDay}></div>)
        }

        // Actual days
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
            const isToday = new Date().toDateString() === date.toDateString()
            const isSelected = selectedDate.toDateString() === date.toDateString()

            days.push(
                <button
                    key={day}
                    className={`${styles.day} ${isSelected ? styles.selected : ''} ${isToday ? styles.today : ''}`}
                    onClick={() => handleDateClick(day)}
                >
                    {day}
                </button>
            )
        }
        return days
    }

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h2 className={styles.title}>Calendar</h2>
                <div className={styles.controls}>
                    <button onClick={prevMonth} className={styles.navBtn}><CaretLeft size={20} /></button>
                    <span className={styles.monthLabel}>
                        {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                    </span>
                    <button onClick={nextMonth} className={styles.navBtn}><CaretRight size={20} /></button>
                </div>
            </header>

            <div className={styles.grid}>
                <div className={styles.weekDays}>
                    <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                </div>
                <div className={styles.daysContainer}>
                    {renderDays()}
                </div>
            </div>

            <div className={styles.selectedInfo}>
                <h3>{selectedDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</h3>

                {selectedTasks.length > 0 ? (
                    <div className={styles.taskList}>
                        {selectedTasks.map(task => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                onToggle={onToggle}
                                onDelete={onDelete}
                                onEdit={onEdit}
                            />
                        ))}
                    </div>
                ) : (
                    <p>No tasks scheduled for this day.</p>
                )}
            </div>
        </div>
    )
}

export default CalendarView
