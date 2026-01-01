import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { StatCard } from '@/components/dashboard/StatCard';
import { EmployeeCard } from '@/components/dashboard/EmployeeCard';
import { ActivityFeed } from '@/components/dashboard/ActivityFeed';
import { AttendanceChart } from '@/components/dashboard/AttendanceChart';
import { mockEmployees, mockStats, mockActivityLogs, mockWeeklyData } from '@/data/mockData';
import { Users, UserCheck, Clock, UserX, Plane, RefreshCw, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Index() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-4 lg:p-8 overflow-auto">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">
                Attendance Dashboard
              </h2>
              <p className="text-muted-foreground mt-1">{currentDate}</p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="sm" className="gap-2">
                <RefreshCw className="w-4 h-4" />
                <span className="hidden sm:inline">Refresh</span>
              </Button>
              <Button variant="default" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">Export Report</span>
              </Button>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <StatCard
              title="Total Employees"
              value={mockStats.total}
              icon={<Users className="w-6 h-6" />}
              variant="total"
              delay={0}
            />
            <StatCard
              title="Present Today"
              value={mockStats.present}
              icon={<UserCheck className="w-6 h-6" />}
              trend={{ value: 5, isPositive: true }}
              variant="present"
              delay={50}
            />
            <StatCard
              title="Late Arrivals"
              value={mockStats.late}
              icon={<Clock className="w-6 h-6" />}
              trend={{ value: 12, isPositive: false }}
              variant="late"
              delay={100}
            />
            <StatCard
              title="Absent"
              value={mockStats.absent}
              icon={<UserX className="w-6 h-6" />}
              variant="absent"
              delay={150}
            />
            <StatCard
              title="On Leave"
              value={mockStats.onLeave}
              icon={<Plane className="w-6 h-6" />}
              variant="leave"
              delay={200}
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Chart & Employees */}
            <div className="xl:col-span-2 space-y-6">
              <AttendanceChart data={mockWeeklyData} />
              
              {/* Employee Grid */}
              <div className="animate-slide-up" style={{ animationDelay: '250ms' }}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-foreground">Employee Status</h3>
                    <p className="text-sm text-muted-foreground">Real-time check-in status</p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary">
                    View All →
                  </Button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {mockEmployees.slice(0, 6).map((employee, index) => (
                    <EmployeeCard 
                      key={employee.id} 
                      employee={employee} 
                      delay={300 + index * 50}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Activity Feed */}
            <div className="xl:col-span-1">
              <ActivityFeed activities={mockActivityLogs} />
              
              {/* Quick Stats */}
              <div className="mt-6 rounded-xl border border-border/50 bg-card p-6 shadow-sm animate-slide-up" style={{ animationDelay: '500ms' }}>
                <h3 className="font-semibold text-foreground mb-4">Attendance Rate</h3>
                <div className="relative w-full h-32 flex items-center justify-center">
                  <svg className="w-32 h-32 transform -rotate-90">
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="hsl(var(--muted))"
                      strokeWidth="12"
                    />
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      fill="none"
                      stroke="hsl(var(--status-present))"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray={`${(mockStats.present / mockStats.total) * 352} 352`}
                      className="transition-all duration-1000"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-foreground">
                      {Math.round((mockStats.present / mockStats.total) * 100)}%
                    </span>
                    <span className="text-xs text-muted-foreground">On Time</span>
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
