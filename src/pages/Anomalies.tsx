import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { AlertTriangle, MapPin, Smartphone, Clock, User, Shield, Eye, CheckCircle } from 'lucide-react';

const anomalies = [
  { 
    id: 1, 
    type: 'location', 
    severity: 'high',
    employee: 'James Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
    title: 'Check-in from unusual location',
    description: 'GPS coordinates detected 50km away from usual office location',
    time: '2 hours ago',
    resolved: false
  },
  { 
    id: 2, 
    type: 'device', 
    severity: 'medium',
    employee: 'Robert Martinez',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    title: 'Multiple device login',
    description: 'Same credentials used from 2 different devices within 5 minutes',
    time: '3 hours ago',
    resolved: false
  },
  { 
    id: 3, 
    type: 'pattern', 
    severity: 'low',
    employee: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    title: 'Repeated late arrivals',
    description: 'Late check-in detected 4 times this week (pattern detected)',
    time: '5 hours ago',
    resolved: true
  },
  { 
    id: 4, 
    type: 'identity', 
    severity: 'high',
    employee: 'Unknown',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&crop=face',
    title: 'Face recognition mismatch',
    description: 'Face detected does not match registered employee profile',
    time: '1 day ago',
    resolved: false
  },
];

const severityConfig = {
  high: { label: 'High Risk', className: 'bg-status-absent text-status-absent-bg', icon: AlertTriangle },
  medium: { label: 'Medium', className: 'bg-status-late text-status-late-bg', icon: Shield },
  low: { label: 'Low', className: 'bg-status-leave text-status-leave-bg', icon: Eye },
};

const typeIcons = {
  location: MapPin,
  device: Smartphone,
  pattern: Clock,
  identity: User,
};

export default function Anomalies() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activePath="/anomalies" />
        <main className="flex-1 p-4 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Anomaly Detection</h2>
              <p className="text-muted-foreground mt-1">AI-powered attendance anomaly monitoring</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline">Mark All Reviewed</Button>
              <Button>Configure Rules</Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {[
              { label: 'Active Anomalies', value: 3, color: 'text-status-absent' },
              { label: 'Resolved Today', value: 5, color: 'text-status-present' },
              { label: 'Detection Rate', value: '99.2%', color: 'text-primary' },
            ].map((stat, index) => (
              <div 
                key={stat.label}
                className="rounded-xl border border-border/50 bg-card p-5 shadow-sm animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className={`text-3xl font-bold mt-1 ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Anomalies List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Recent Anomalies</h3>
              <div className="flex gap-2">
                <Button variant="ghost" size="sm">All</Button>
                <Button variant="ghost" size="sm">Unresolved</Button>
                <Button variant="ghost" size="sm">Resolved</Button>
              </div>
            </div>

            {anomalies.map((anomaly, index) => {
              const severity = severityConfig[anomaly.severity as keyof typeof severityConfig];
              const TypeIcon = typeIcons[anomaly.type as keyof typeof typeIcons];
              
              return (
                <div 
                  key={anomaly.id}
                  className={`rounded-xl border bg-card p-5 shadow-sm transition-all hover:shadow-md animate-slide-up
                    ${anomaly.resolved ? 'border-border/50 opacity-60' : 'border-status-absent/30 bg-status-absent-bg/10'}
                  `}
                  style={{ animationDelay: `${150 + index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                      ${anomaly.severity === 'high' ? 'bg-status-absent/10 text-status-absent' : ''}
                      ${anomaly.severity === 'medium' ? 'bg-status-late/10 text-status-late' : ''}
                      ${anomaly.severity === 'low' ? 'bg-status-leave/10 text-status-leave' : ''}
                    `}>
                      <TypeIcon className="w-6 h-6" />
                    </div>

                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold text-foreground">{anomaly.title}</h4>
                            {anomaly.resolved && (
                              <span className="flex items-center gap-1 text-xs text-status-present bg-status-present-bg px-2 py-0.5 rounded-full">
                                <CheckCircle className="w-3 h-3" />
                                Resolved
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{anomaly.description}</p>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${severity.className}`}>
                          {severity.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 mt-4">
                        <div className="flex items-center gap-2">
                          <img
                            src={anomaly.avatar}
                            alt={anomaly.employee}
                            className="w-6 h-6 rounded-full object-cover"
                          />
                          <span className="text-sm text-foreground">{anomaly.employee}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">{anomaly.time}</span>
                        {!anomaly.resolved && (
                          <div className="flex gap-2 ml-auto">
                            <Button size="sm" variant="outline">Dismiss</Button>
                            <Button size="sm">Investigate</Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
