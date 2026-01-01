import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Plus, Calendar, Check, X, Clock } from 'lucide-react';

const leaveRequests = [
  { id: 1, employee: 'Sarah Johnson', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face', type: 'Vacation', from: 'Dec 28', to: 'Jan 2', days: 4, status: 'pending', reason: 'Family holiday trip' },
  { id: 2, employee: 'Michael Chen', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', type: 'Sick Leave', from: 'Dec 26', to: 'Dec 27', days: 2, status: 'approved', reason: 'Medical appointment' },
  { id: 3, employee: 'Emily Rodriguez', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', type: 'Personal', from: 'Dec 30', to: 'Dec 30', days: 1, status: 'pending', reason: 'Personal matters' },
  { id: 4, employee: 'James Wilson', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', type: 'Vacation', from: 'Jan 5', to: 'Jan 10', days: 4, status: 'rejected', reason: 'Travel plans' },
];

const leaveBalances = [
  { type: 'Annual Leave', used: 12, total: 20, color: 'bg-primary' },
  { type: 'Sick Leave', used: 3, total: 10, color: 'bg-status-late' },
  { type: 'Personal', used: 2, total: 5, color: 'bg-status-leave' },
];

export default function LeaveManagement() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activePath="/leave" />
        <main className="flex-1 p-4 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Leave Management</h2>
              <p className="text-muted-foreground mt-1">Manage leave requests and balances</p>
            </div>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              New Request
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Leave Requests */}
            <div className="lg:col-span-2 space-y-4 animate-slide-up">
              <h3 className="font-semibold text-foreground">Recent Requests</h3>
              {leaveRequests.map((request, index) => (
                <div 
                  key={request.id}
                  className="rounded-xl border border-border/50 bg-card p-4 shadow-sm animate-fade-in"
                  style={{ animationDelay: `${100 + index * 50}ms` }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <img
                        src={request.avatar}
                        alt={request.employee}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <div>
                        <p className="font-semibold text-foreground">{request.employee}</p>
                        <p className="text-sm text-muted-foreground">{request.type} • {request.days} day(s)</p>
                        <div className="flex items-center gap-2 mt-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span className="text-foreground">{request.from} - {request.to}</span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{request.reason}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium
                        ${request.status === 'approved' ? 'bg-status-present-bg text-status-present' : ''}
                        ${request.status === 'pending' ? 'bg-status-late-bg text-status-late' : ''}
                        ${request.status === 'rejected' ? 'bg-status-absent-bg text-status-absent' : ''}
                      `}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                      {request.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-status-present hover:bg-status-present-bg">
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-status-absent hover:bg-status-absent-bg">
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Leave Balances */}
            <div className="animate-slide-up" style={{ animationDelay: '200ms' }}>
              <div className="rounded-xl border border-border/50 bg-card p-6 shadow-sm">
                <h3 className="font-semibold text-foreground mb-4">Company Leave Balance</h3>
                <div className="space-y-4">
                  {leaveBalances.map((balance) => (
                    <div key={balance.type}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-muted-foreground">{balance.type}</span>
                        <span className="font-medium text-foreground">{balance.used}/{balance.total}</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${balance.color}`}
                          style={{ width: `${(balance.used / balance.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-border/50">
                  <h4 className="font-medium text-foreground mb-3">Upcoming Holidays</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold">1</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">New Year's Day</p>
                        <p className="text-muted-foreground">Jan 1, 2025</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold">20</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">MLK Day</p>
                        <p className="text-muted-foreground">Jan 20, 2025</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
