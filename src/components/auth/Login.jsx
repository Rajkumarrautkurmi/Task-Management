import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import styles from './Auth.module.css'

function Login({ onSwitchToSignup }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { login, googleSignIn: loginWithGoogle } = useAuth()

    async function handleSubmit(e) {
        e.preventDefault()

        try {
            setError('')
            setLoading(true)
            await login(email, password)
        } catch (e) {
            setError('Failed to log in: ' + e.message)
        }

        setLoading(false)
    }

    return (
        <div className={styles.container}>
            <h2 className={styles.title}>Welcome Back</h2>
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
                <button disabled={loading} type="submit" className={styles.submitBtn}>
                    Log In
                </button>
            </form>
            <div className={styles.footer}>
                Need an account? <button onClick={onSwitchToSignup} className={styles.linkBtn}>Sign Up</button>
            </div>

            <div style={{ marginTop: '1rem', borderTop: '1px solid #eee', paddingTop: '1rem', width: '100%', textAlign: 'center' }}>
                <button
                    type="button"
                    onClick={async () => {
                        try {
                            setError('')
                            setLoading(true)
                            await loginWithGoogle()
                            // Successful login will redirect via auth state listener
                        } catch (e) {
                            console.error("Login Page Error:", e)
                            let msg = 'Failed to log in with Google.'
                            if (e.code === 'auth/popup-closed-by-user') {
                                msg = 'Sign-in cancelled.'
                            } else if (e.code === 'auth/network-request-failed') {
                                msg = 'Network error. Please check your connection.'
                            } else if (e.message) {
                                msg = e.message
                            }
                            setError(msg)
                            setLoading(false)
                        }
                    }}
                    className={styles.submitBtn}
                    style={{ backgroundColor: '#DB4437' }} // Google Red
                    disabled={loading}
                >
                    Sign in with Google
                </button>
            </div>
        </div>
    )
}

export default Login
