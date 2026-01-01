import { cn } from '@/lib/utils';
import { AttendanceStatus } from '@/types/employee';

interface StatusBadgeProps {
  status: AttendanceStatus;
  size?: 'sm' | 'md';
}

const statusConfig = {
  present: {
    label: 'Present',
    className: 'bg-status-present-bg text-status-present border-status-present/30',
  },
  late: {
    label: 'Late',
    className: 'bg-status-late-bg text-status-late border-status-late/30',
  },
  absent: {
    label: 'Absent',
    className: 'bg-status-absent-bg text-status-absent border-status-absent/30',
  },
  leave: {
    label: 'On Leave',
    className: 'bg-status-leave-bg text-status-leave border-status-leave/30',
  },
};

export function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border font-medium',
        config.className,
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      )}
    >
      <span className={cn(
        'mr-1.5 rounded-full',
        size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2',
        status === 'present' && 'bg-status-present animate-pulse',
        status === 'late' && 'bg-status-late',
        status === 'absent' && 'bg-status-absent',
        status === 'leave' && 'bg-status-leave'
      )} />
      {config.label}
    </span>
  );
}
