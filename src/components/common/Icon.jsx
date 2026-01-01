// Icon rendering utility for Lucide React icons
import * as Icons from 'lucide-react';

export const Icon = ({ name, className = '', size = 24, ...props }) => {
    const LucideIcon = Icons[name];

    if (!LucideIcon) {
        console.warn(`Icon "${name}" not found in lucide-react`);
        return null;
    }

    return <LucideIcon className={className} size={size} {...props} />;
};

export default Icon;
