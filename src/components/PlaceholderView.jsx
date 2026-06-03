import styles from './PlaceholderView.module.css'

function PlaceholderView({ title, icon: Icon }) {
    return (
        <div className={styles.container}>
            <Icon size={64} className={styles.icon} />
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.text}>This feature is coming soon!</p>
        </div>
    )
}

export default PlaceholderView
