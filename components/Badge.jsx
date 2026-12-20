import styles from './Badge.module.css';
import Icon from './Icon';

export default function Badge({ children, icon, variant = 'subtle', className = '' }) {
    return (
        <span className={`${styles.badge} ${styles[variant] ?? ''} ${className}`.trim()}>
            {icon && <Icon name={icon} size={12} />}
            <span>{children}</span>
        </span>
    );
}
