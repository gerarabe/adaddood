
import { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    delay?: number;
}

export function FeatureCard({ title, description, icon: Icon, delay = 0 }: FeatureCardProps) {
    return (
        <div
            className="p-6 rounded-lg border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] transition-colors group"
        // Animation would be added here later
        >
            <div className="h-12 w-12 rounded-lg bg-[var(--primary)]/10 flex items-center justify-center mb-4 group-hover:bg-[var(--primary)]/20 transition-colors">
                <Icon className="h-6 w-6 text-[var(--primary)]" />
            </div>
            <h3 className="text-xl font-semibold mb-2">{title}</h3>
            <p className="text-[var(--muted-foreground)]">{description}</p>
        </div>
    );
}
