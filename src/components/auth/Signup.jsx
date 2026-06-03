import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import styles from './Auth.module.css'

function Signup({ onSwitchToLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { signup } = useAuth()

    async function handleSubmit(e) {
        e.preventDefault()

        if (password !== confirmPassword) {
            return setError("Passwords do not match")
        }

        try {
            setError('')
            setLoading(true)
            await signup(email, password)
        } catch (e) {
            setError('Failed to create an account: ' + e.message)
        }

        setLoading(false)
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Create Account</h2>
            {error && <div className={styles.error}>{error}</div>}
            <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.field}>
                    <label>Email</label>
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={styles.input}
                    />
                </div>
                <div className={styles.field}>
                    <label>Password</label>
                    <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={styles.input}
                    />
                </div>
                <div className={styles.field}>
                    <label>Confirm Password</label>
                    <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={styles.input}
                    />
                </div>
                <button disabled={loading} type="submit" className={styles.submitBtn}>
                    Sign Up
                </button>
            </form>
            <div className={styles.footer}>
                Already have an account? <button onClick={onSwitchToLogin} className={styles.linkBtn}>Log In</button>
            </div>
        </div>
    )
}

export default Signup
