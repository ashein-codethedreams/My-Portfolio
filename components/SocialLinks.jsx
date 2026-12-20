import Icon from './Icon';

export default function SocialLinks({ items, className = '', linkClassName = '', iconSize = 18 }) {
    return (
        <div className={className}>
            {items.map((social) => {
                const isExternal = !social.href.startsWith('mailto:');
                return (
                    <a
                        key={social.label}
                        href={social.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noopener noreferrer' : undefined}
                        className={linkClassName}
                        aria-label={social.label}
                    >
                        <Icon name={social.icon} size={iconSize} />
                    </a>
                );
            })}
        </div>
    );
}
