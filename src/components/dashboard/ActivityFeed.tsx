import { ActivityLog } from '@/types/employee';
import { cn } from '@/lib/utils';
import { LogIn, LogOut, Clock, AlertTriangle } from 'lucide-react';

interface ActivityFeedProps {
  activities: ActivityLog[];
}

const actionConfig = {
  'check-in': {
    icon: LogIn,
    label: 'Checked in',
    className: 'text-status-present bg-status-present/10',
  },
  'check-out': {
    icon: LogOut,
    label: 'Checked out',
    className: 'text-muted-foreground bg-muted',
  },
  'late-arrival': {
    icon: Clock,
    label: 'Late arrival',
    className: 'text-status-late bg-status-late/10',
  },
  'early-departure': {
    icon: LogOut,
    label: 'Early departure',
    className: 'text-status-late bg-status-late/10',
  },
  'anomaly': {
    icon: AlertTriangle,
    label: 'Anomaly detected',
    className: 'text-status-absent bg-status-absent/10',
  },
};

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div className="rounded-xl border border-border/50 bg-card shadow-sm animate-slide-up" style={{ animationDelay: '300ms' }}>
      <div className="p-4 border-b border-border/50">
        <h3 className="font-semibold text-foreground">Recent Activity</h3>
        <p className="text-sm text-muted-foreground">Live attendance updates</p>
      </div>
      
      <div className="divide-y divide-border/50">
        {activities.map((activity, index) => {
          const config = actionConfig[activity.action];
          const Icon = config.icon;
          
          return (
            <div
              key={activity.id}
              className="p-4 flex items-start gap-3 hover:bg-muted/30 transition-colors animate-fade-in"
              style={{ animationDelay: `${400 + index * 100}ms` }}
            >
              {/* Avatar */}
              <img
                src={activity.employeeAvatar}
                alt={activity.employeeName}
                className="w-10 h-10 rounded-lg object-cover ring-1 ring-border/50"
              />
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      {activity.employeeName}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className={cn(
                        'inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium',
                        config.className
                      )}>
                        <Icon className="w-3 h-3" />
                        {config.label}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {activity.timestamp}
                  </span>
                </div>
                
                {(activity.location || activity.details) && (
                  <p className="text-xs text-muted-foreground mt-1.5">
                    {activity.location && <span>{activity.location}</span>}
                    {activity.location && activity.details && <span> • </span>}
                    {activity.details && <span className="text-status-late">{activity.details}</span>}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="p-3 border-t border-border/50">
        <button className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-colors">
          View all activity →
        </button>
      </div>
    </div>
  );
}
