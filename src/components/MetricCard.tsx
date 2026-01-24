import React from 'react';
import type { LucideIcon } from 'lucide-react';

interface MetricCardProps {
    title: string;
    value: string | number;
    subValue?: string;
    icon: LucideIcon;
    trend?: 'up' | 'down' | 'neutral';
    color: 'green' | 'red' | 'blue' | 'purple' | 'orange';
    delay?: number;
}

const MetricCard: React.FC<MetricCardProps> = ({
    title,
    value,
    subValue,
    icon: Icon,
    color,
    delay = 0
}) => {
    const colorMap = {
        green: 'text-emerald bg-emerald/15',
        red: 'text-ruby bg-ruby/15',
        blue: 'text-peacock bg-peacock/15',
        purple: 'text-accent-purple bg-accent-purple/15',
        orange: 'text-sunset bg-sunset/15',
    };

    const glowMap = {
        green: 'bg-emerald',
        red: 'bg-ruby',
        blue: 'bg-peacock',
        purple: 'bg-accent-purple',
        orange: 'bg-sunset',
    };

    const borderMap = {
        green: 'border-emerald/30',
        red: 'border-ruby/30',
        blue: 'border-peacock/30',
        purple: 'border-accent-purple/30',
        orange: 'border-sunset/30',
    };

    return (
        <div
            className={`glass-card rounded-2xl p-6 relative overflow-hidden group hover:scale-[1.02] transition-all duration-300 animate-slide-up border-2 ${borderMap[color]}`}
            style={{ animationDelay: `${delay}s` }}
        >
            <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${glowMap[color]} opacity-25 blur-2xl group-hover:opacity-40 transition-opacity`} />

            {/* Top corner decoration */}
            <div className="absolute top-2 right-2 flex gap-1 opacity-40">
                <div className={`w-1 h-1 rounded-full ${glowMap[color]}`} />
                <div className={`w-1 h-1 rounded-full ${glowMap[color]}`} />
            </div>

            <div className="flex items-start justify-between">
                <div>
                    <p className="text-amber-200/70 text-sm font-medium tracking-wide">{title}</p>
                    <h3 className={`text-3xl font-display font-bold bg-gradient-to-br from-white to-amber-100 bg-clip-text text-transparent mt-1 group-hover:scale-105 transition-transform origin-left`}>
                        {value}
                    </h3>
                </div>
                <div className={`h-12 w-12 rounded-xl ${colorMap[color]} flex items-center justify-center ring-1 ring-white/10 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                </div>
            </div>

            {subValue && (
                <div className="mt-4 flex items-center gap-2 text-xs text-amber-200/60">
                    {subValue}
                </div>
            )}
        </div>
    );
};

export default MetricCard;
