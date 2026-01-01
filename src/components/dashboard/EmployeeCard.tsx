import { Employee } from '@/types/employee';
import { StatusBadge } from './StatusBadge';
import { cn } from '@/lib/utils';
import { MapPin, Clock, AlertTriangle, TrendingUp } from 'lucide-react';

interface EmployeeCardProps {
  employee: Employee;
  delay?: number;
}

const riskStyles = {
  normal: 'border-border/50',
  warning: 'border-status-late/50 bg-status-late-bg/20',
  high: 'border-status-absent/50 bg-status-absent-bg/20',
};

export function EmployeeCard({ employee, delay = 0 }: EmployeeCardProps) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-xl border bg-card p-4 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
        riskStyles[employee.riskLevel],
        'animate-scale-in'
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative">
          <img
            src={employee.avatar}
            alt={employee.name}
            className="w-14 h-14 rounded-xl object-cover ring-2 ring-border/50 transition-transform duration-300 group-hover:scale-105"
          />
          {employee.riskLevel !== 'normal' && (
            <div className={cn(
              'absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center',
              employee.riskLevel === 'warning' ? 'bg-status-late' : 'bg-status-absent'
            )}>
              <AlertTriangle className="w-3 h-3 text-primary-foreground" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-foreground truncate">{employee.name}</h3>
              <p className="text-sm text-muted-foreground">{employee.position}</p>
            </div>
            <StatusBadge status={employee.status} size="sm" />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            {employee.checkInTime && (
              <div className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{employee.checkInTime}</span>
              </div>
            )}
            {employee.location && (
              <div className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                <span>{employee.location}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Attendance Score */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Attendance Score</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all duration-500',
                  employee.attendanceScore >= 90 ? 'bg-status-present' :
                  employee.attendanceScore >= 75 ? 'bg-status-late' : 'bg-status-absent'
                )}
                style={{ width: `${employee.attendanceScore}%` }}
              />
            </div>
            <span className={cn(
              'font-semibold text-sm',
              employee.attendanceScore >= 90 ? 'text-status-present' :
              employee.attendanceScore >= 75 ? 'text-status-late' : 'text-status-absent'
            )}>
              {employee.attendanceScore}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
