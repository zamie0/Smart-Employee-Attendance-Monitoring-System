import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Download, TrendingUp, TrendingDown, Users, Clock, Calendar, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';

const monthlyData = [
  { month: 'Jul', attendance: 94, late: 4, absent: 2 },
  { month: 'Aug', attendance: 92, late: 5, absent: 3 },
  { month: 'Sep', attendance: 96, late: 3, absent: 1 },
  { month: 'Oct', attendance: 93, late: 4, absent: 3 },
  { month: 'Nov', attendance: 95, late: 3, absent: 2 },
  { month: 'Dec', attendance: 91, late: 6, absent: 3 },
];

const departmentData = [
  { name: 'Engineering', value: 35, color: 'hsl(var(--primary))' },
  { name: 'Design', value: 12, color: 'hsl(var(--status-present))' },
  { name: 'Marketing', value: 8, color: 'hsl(var(--status-late))' },
  { name: 'HR', value: 4, color: 'hsl(var(--status-leave))' },
  { name: 'Finance', value: 3, color: 'hsl(var(--status-absent))' },
];

const hourlyData = [
  { hour: '7AM', checkins: 5 },
  { hour: '8AM', checkins: 25 },
  { hour: '9AM', checkins: 45 },
  { hour: '10AM', checkins: 8 },
  { hour: '11AM', checkins: 3 },
  { hour: '12PM', checkins: 1 },
];

export default function Analytics() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activePath="/analytics" />
        <main className="flex-1 p-4 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Analytics</h2>
              <p className="text-muted-foreground mt-1">Workforce insights and trends</p>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {[
              { label: 'Avg Attendance Rate', value: '93.5%', icon: Target, trend: '+2.1%', positive: true },
              { label: 'Total Work Hours', value: '12,450', icon: Clock, trend: '+156h', positive: true },
              { label: 'Active Employees', value: '62', icon: Users, trend: '+3', positive: true },
              { label: 'Avg Late Arrivals', value: '4.2/day', icon: Calendar, trend: '-0.8', positive: true },
            ].map((kpi, index) => (
              <div 
                key={kpi.label}
                className="rounded-xl border border-border/50 bg-card p-5 shadow-sm animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{kpi.label}</p>
                    <p className="text-2xl font-bold text-foreground mt-1">{kpi.value}</p>
                    <div className={`flex items-center gap-1 mt-2 text-sm ${kpi.positive ? 'text-status-present' : 'text-status-absent'}`}>
                      {kpi.positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      <span>{kpi.trend} vs last month</span>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <kpi.icon className="w-5 h-5 text-primary" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Monthly Trend */}
            <div className="rounded-xl border border-border/50 bg-card p-6 shadow-sm animate-slide-up" style={{ animationDelay: '200ms' }}>
              <h3 className="font-semibold text-foreground mb-4">Monthly Attendance Trend</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={monthlyData}>
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.75rem',
                      }}
                    />
                    <Area type="monotone" dataKey="attendance" stroke="hsl(var(--primary))" fill="hsl(var(--primary) / 0.2)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Department Distribution */}
            <div className="rounded-xl border border-border/50 bg-card p-6 shadow-sm animate-slide-up" style={{ animationDelay: '250ms' }}>
              <h3 className="font-semibold text-foreground mb-4">Employees by Department</h3>
              <div className="h-64 flex items-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.75rem',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 ml-4">
                  {departmentData.map((dept) => (
                    <div key={dept.name} className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: dept.color }} />
                      <span className="text-muted-foreground">{dept.name}</span>
                      <span className="font-medium text-foreground">{dept.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Check-in Distribution */}
          <div className="rounded-xl border border-border/50 bg-card p-6 shadow-sm animate-slide-up" style={{ animationDelay: '300ms' }}>
            <h3 className="font-semibold text-foreground mb-4">Daily Check-in Distribution</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hourlyData}>
                  <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '0.75rem',
                    }}
                  />
                  <Bar dataKey="checkins" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
