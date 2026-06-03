import { Play, Pause, ArrowCounterClockwise } from 'phosphor-react'
import styles from './FocusView.module.css'

function FocusView({ timeLeft, isActive, mode, onToggle, onReset, onSetMode }) {
    // Logic lifted to App.jsx

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }

    const progress = 100 - (timeLeft / ((mode === 'focus' ? 25 : mode === 'shortBreak' ? 5 : 15) * 60)) * 100

    return (
        <div className={styles.container}>
            <h2 className={styles.header}>Focus Mode</h2>

            <div className={styles.tabs}>
                <button
                    className={`${styles.tab} ${mode === 'focus' ? styles.activeTab : ''}`}
                    onClick={() => onSetMode('focus')}
                >
                    Focus
                </button>
                <button
                    className={`${styles.tab} ${mode === 'shortBreak' ? styles.activeTab : ''}`}
                    onClick={() => onSetMode('shortBreak')}
                >
                    Short Break
                </button>
                <button
                    className={`${styles.tab} ${mode === 'longBreak' ? styles.activeTab : ''}`}
                    onClick={() => onSetMode('longBreak')}
                >
                    Long Break
                </button>
            </div>

            <div className={styles.timerCircle}>
                <div className={styles.timerContent}>
                    <span className={styles.time}>{formatTime(timeLeft)}</span>
                    <span className={styles.status}>{isActive ? 'RUNNING' : 'PAUSED'}</span>
                </div>
                <svg className={styles.svg} viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" className={styles.bgCircle} />
                    <circle
                        cx="50" cy="50" r="45"
                        className={styles.progressCircle}
                        strokeDasharray="283"
                        strokeDashoffset={283 - (283 * progress) / 100}
                    />
                </svg>
            </div>

            <div className={styles.controls}>
                <button className={styles.toggleBtn} onClick={onToggle}>
                    {isActive ? <Pause size={32} weight="fill" /> : <Play size={32} weight="fill" />}
                </button>
                <button className={styles.resetBtn} onClick={onReset}>
                    <ArrowCounterClockwise size={24} />
                </button>
            </div>
        </div>
    )
}

export default FocusView
