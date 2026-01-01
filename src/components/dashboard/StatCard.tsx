import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant: 'present' | 'late' | 'absent' | 'leave' | 'total';
  delay?: number;
}

const variantStyles = {
  present: 'border-l-status-present bg-status-present-bg/50',
  late: 'border-l-status-late bg-status-late-bg/50',
  absent: 'border-l-status-absent bg-status-absent-bg/50',
  leave: 'border-l-status-leave bg-status-leave-bg/50',
  total: 'border-l-primary bg-accent/50',
};

const iconStyles = {
  present: 'text-status-present bg-status-present/10',
  late: 'text-status-late bg-status-late/10',
  absent: 'text-status-absent bg-status-absent/10',
  leave: 'text-status-leave bg-status-leave/10',
  total: 'text-primary bg-primary/10',
};

export function StatCard({ title, value, icon, trend, variant, delay = 0 }: StatCardProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-border/50 bg-card p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-1',
        'border-l-4',
        variantStyles[variant],
        'animate-slide-up'
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold tracking-tight text-foreground">{value}</p>
          {trend && (
            <p className={cn(
              'text-xs font-medium flex items-center gap-1',
              trend.isPositive ? 'text-status-present' : 'text-status-absent'
            )}>
              <span>{trend.isPositive ? '↑' : '↓'}</span>
              <span>{Math.abs(trend.value)}% vs last week</span>
            </p>
          )}
        </div>
        <div className={cn(
          'rounded-xl p-3 transition-transform duration-300 hover:scale-110',
          iconStyles[variant]
        )}>
          {icon}
        </div>
      </div>
      
      {/* Decorative gradient */}
      <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full opacity-10 blur-2xl bg-gradient-to-br from-primary to-primary-glow" />
    </div>
  );
}
