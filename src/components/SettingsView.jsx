
import { useState } from 'react'
import { Bell, Moon, SpeakerHigh, ShieldCheck, CaretRight, SignOut } from 'phosphor-react'
import styles from './SettingsView.module.css'

import { useAuth } from '../contexts/AuthContext'

function SettingsView({ settings, onToggle }) {
    // Props passed from App.jsx for persistence
    const { logout } = useAuth()

    const handleLogout = async () => {
        try {
            await logout()
            window.location.reload()
        } catch (e) {
            console.error("Failed to logout", e)
        }
    }


    return (
        <div className={styles.container}>
            <h2 className={styles.header}>Settings</h2>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>General</h3>

                <div className={styles.option}>
                    <div className={styles.optionInfo}>
                        <div className={styles.iconWrapper}><Bell size={24} /></div>
                        <span>Notifications</span>
                    </div>
                    <button
                        className={`${styles.toggle} ${settings.notifications ? styles.active : ''} `}
                        onClick={() => onToggle('notifications')}
                        aria-label="Toggle Notifications"
                    >
                        <div className={styles.thumb} />
                    </button>
                </div>

                <div className={styles.option}>
                    <div className={styles.optionInfo}>
                        <div className={styles.iconWrapper}><Moon size={24} /></div>
                        <span>Dark Mode</span>
                    </div>
                    <button
                        className={`${styles.toggle} ${settings.darkMode ? styles.active : ''} `}
                        onClick={() => onToggle('darkMode')}
                        aria-label="Toggle Dark Mode"
                    >
                        <div className={styles.thumb} />
                    </button>
                </div>

                <div className={styles.option}>
                    <div className={styles.optionInfo}>
                        <div className={styles.iconWrapper}><SpeakerHigh size={24} /></div>
                        <span>Sounds</span>
                    </div>
                    <button
                        className={`${styles.toggle} ${settings.sounds ? styles.active : ''} `}
                        onClick={() => onToggle('sounds')}
                        aria-label="Toggle Sounds"
                    >
                        <div className={styles.thumb} />
                    </button>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Account</h3>

                <button className={styles.linkOption}>
                    <div className={styles.optionInfo}>
                        <div className={styles.iconWrapper}><ShieldCheck size={24} /></div>
                        <span>Privacy & Security</span>
                    </div>
                    <CaretRight size={20} className={styles.caret} />
                </button>

                <button className={styles.linkOption} onClick={handleLogout} style={{ marginTop: '0.5rem', color: '#EF4444' }}>
                    <div className={styles.optionInfo}>
                        <div className={styles.iconWrapper}><SignOut size={24} /></div>
                        <span>Log Out</span>
                    </div>
                    <CaretRight size={20} className={styles.caret} />
                </button>
            </div>

            <div className={styles.footer}>
                <p>App Version 1.0.0</p>
            </div>
        </div>
    )
}

export default SettingsView
