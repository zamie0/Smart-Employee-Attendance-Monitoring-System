import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { mockEmployees } from '@/data/mockData';
import { StatusBadge } from '@/components/dashboard/StatusBadge';
import { Button } from '@/components/ui/button';
import { Calendar, ChevronLeft, ChevronRight, Download } from 'lucide-react';

const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const currentWeek = ['23', '24', '25', '26', '27', '28', '29'];

export default function Attendance() {
  const [selectedDate, setSelectedDate] = useState('December 2024');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activePath="/attendance" />
        <main className="flex-1 p-4 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Attendance Records</h2>
              <p className="text-muted-foreground mt-1">Track daily attendance</p>
            </div>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>

          {/* Calendar Navigation */}
          <div className="flex items-center justify-between mb-6 animate-slide-up">
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon">
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                <span className="font-semibold text-foreground">{selectedDate}</span>
              </div>
              <Button variant="outline" size="icon">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm">Today</Button>
              <Button variant="outline" size="sm">This Week</Button>
              <Button variant="default" size="sm">This Month</Button>
            </div>
          </div>

          {/* Weekly View */}
          <div className="rounded-xl border border-border/50 bg-card shadow-sm overflow-hidden animate-slide-up" style={{ animationDelay: '100ms' }}>
            {/* Week Header */}
            <div className="grid grid-cols-8 border-b border-border/50 bg-muted/30">
              <div className="p-4 text-sm font-medium text-muted-foreground">Employee</div>
              {weekDays.map((day, i) => (
                <div key={day} className="p-4 text-center">
                  <p className="text-xs text-muted-foreground">{day}</p>
                  <p className="text-lg font-semibold text-foreground">{currentWeek[i]}</p>
                </div>
              ))}
            </div>

            {/* Employee Rows */}
            {mockEmployees.slice(0, 6).map((employee, index) => (
              <div 
                key={employee.id} 
                className="grid grid-cols-8 border-b border-border/50 hover:bg-muted/20 transition-colors animate-fade-in"
                style={{ animationDelay: `${150 + index * 50}ms` }}
              >
                <div className="p-4 flex items-center gap-3">
                  <img
                    src={employee.avatar}
                    alt={employee.name}
                    className="w-8 h-8 rounded-lg object-cover"
                  />
                  <div>
                    <p className="font-medium text-foreground text-sm">{employee.name}</p>
                    <p className="text-xs text-muted-foreground">{employee.department}</p>
                  </div>
                </div>
                {weekDays.map((_, dayIndex) => {
                  const statuses = ['present', 'present', 'late', 'present', 'present', 'leave', 'absent'] as const;
                  const status = statuses[(dayIndex + index) % statuses.length];
                  return (
                    <div key={dayIndex} className="p-4 flex items-center justify-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium
                        ${status === 'present' ? 'bg-status-present-bg text-status-present' : ''}
                        ${status === 'late' ? 'bg-status-late-bg text-status-late' : ''}
                        ${status === 'absent' ? 'bg-status-absent-bg text-status-absent' : ''}
                        ${status === 'leave' ? 'bg-status-leave-bg text-status-leave' : ''}
                      `}>
                        {status === 'present' ? '✓' : status === 'late' ? 'L' : status === 'absent' ? '✗' : '🏖'}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex items-center gap-6 mt-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-status-present-bg flex items-center justify-center text-status-present text-xs">✓</div>
              <span className="text-muted-foreground">Present</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-status-late-bg flex items-center justify-center text-status-late text-xs">L</div>
              <span className="text-muted-foreground">Late</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-status-absent-bg flex items-center justify-center text-status-absent text-xs">✗</div>
              <span className="text-muted-foreground">Absent</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded bg-status-leave-bg flex items-center justify-center text-xs">🏖</div>
              <span className="text-muted-foreground">Leave</span>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
