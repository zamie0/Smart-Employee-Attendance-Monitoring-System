import { WeeklyAttendance } from '@/types/employee';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface AttendanceChartProps {
  data: WeeklyAttendance[];
}

export function AttendanceChart({ data }: AttendanceChartProps) {
  return (
    <div className="rounded-xl border border-border/50 bg-card p-6 shadow-sm animate-slide-up" style={{ animationDelay: '200ms' }}>
      <div className="mb-6">
        <h3 className="font-semibold text-foreground">Weekly Attendance</h3>
        <p className="text-sm text-muted-foreground">Attendance trends for this week</p>
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
            <XAxis 
              dataKey="day" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '0.75rem',
                boxShadow: 'var(--shadow-lg)',
              }}
              labelStyle={{ color: 'hsl(var(--foreground))', fontWeight: 600 }}
              cursor={{ fill: 'hsl(var(--muted))', opacity: 0.3 }}
            />
            <Bar 
              dataKey="present" 
              name="Present"
              fill="hsl(var(--status-present))" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="late" 
              name="Late"
              fill="hsl(var(--status-late))" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="absent" 
              name="Absent"
              fill="hsl(var(--status-absent))" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      
      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-status-present" />
          <span className="text-sm text-muted-foreground">Present</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-status-late" />
          <span className="text-sm text-muted-foreground">Late</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-sm bg-status-absent" />
          <span className="text-sm text-muted-foreground">Absent</span>
        </div>
      </div>
    </div>
  );
}
