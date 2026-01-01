import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { FileText, Download, Calendar, Filter, Clock, Users, TrendingUp, Printer } from 'lucide-react';

const reportTemplates = [
  { id: 1, name: 'Daily Attendance Report', description: 'Summary of daily check-ins, late arrivals, and absences', icon: Clock, lastGenerated: '2 hours ago' },
  { id: 2, name: 'Weekly Summary', description: 'Week-over-week attendance trends and statistics', icon: Calendar, lastGenerated: '1 day ago' },
  { id: 3, name: 'Employee Performance', description: 'Individual attendance scores and patterns', icon: Users, lastGenerated: '3 days ago' },
  { id: 4, name: 'Compliance Report', description: 'Labour law compliance and overtime tracking', icon: FileText, lastGenerated: '1 week ago' },
  { id: 5, name: 'Trend Analysis', description: 'Long-term attendance patterns and predictions', icon: TrendingUp, lastGenerated: '2 weeks ago' },
];

const recentReports = [
  { id: 1, name: 'December Weekly Report.pdf', size: '245 KB', date: 'Dec 22, 2024', type: 'PDF' },
  { id: 2, name: 'Q4 Attendance Summary.xlsx', size: '1.2 MB', date: 'Dec 20, 2024', type: 'Excel' },
  { id: 3, name: 'November Compliance.pdf', size: '180 KB', date: 'Dec 1, 2024', type: 'PDF' },
  { id: 4, name: 'Employee Scores Oct-Nov.csv', size: '56 KB', date: 'Nov 30, 2024', type: 'CSV' },
];

export default function Reports() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activePath="/reports" />
        <main className="flex-1 p-4 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Reports</h2>
              <p className="text-muted-foreground mt-1">Generate and download attendance reports</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                Filters
              </Button>
              <Button className="gap-2">
                <FileText className="w-4 h-4" />
                Custom Report
              </Button>
            </div>
          </div>

          {/* Report Templates */}
          <div className="mb-8 animate-slide-up">
            <h3 className="font-semibold text-foreground mb-4">Report Templates</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reportTemplates.map((template, index) => (
                <div 
                  key={template.id}
                  className="group rounded-xl border border-border/50 bg-card p-5 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer animate-fade-in"
                  style={{ animationDelay: `${100 + index * 50}ms` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <template.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">{template.name}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{template.description}</p>
                      <p className="text-xs text-muted-foreground mt-2">Last generated: {template.lastGenerated}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 pt-4 border-t border-border/50">
                    <Button size="sm" variant="outline" className="flex-1 gap-2">
                      <Printer className="w-4 h-4" />
                      Preview
                    </Button>
                    <Button size="sm" className="flex-1 gap-2">
                      <Download className="w-4 h-4" />
                      Generate
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Reports */}
          <div className="animate-slide-up" style={{ animationDelay: '300ms' }}>
            <h3 className="font-semibold text-foreground mb-4">Recent Reports</h3>
            <div className="rounded-xl border border-border/50 bg-card shadow-sm overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/50 bg-muted/30">
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">File Name</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Type</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Size</th>
                    <th className="text-left p-4 text-sm font-medium text-muted-foreground">Date</th>
                    <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentReports.map((report, index) => (
                    <tr 
                      key={report.id} 
                      className="border-b border-border/50 hover:bg-muted/20 transition-colors animate-fade-in"
                      style={{ animationDelay: `${350 + index * 50}ms` }}
                    >
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center
                            ${report.type === 'PDF' ? 'bg-status-absent/10 text-status-absent' : ''}
                            ${report.type === 'Excel' ? 'bg-status-present/10 text-status-present' : ''}
                            ${report.type === 'CSV' ? 'bg-status-leave/10 text-status-leave' : ''}
                          `}>
                            <FileText className="w-5 h-5" />
                          </div>
                          <span className="font-medium text-foreground">{report.name}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-1 rounded-md bg-muted text-sm text-muted-foreground">{report.type}</span>
                      </td>
                      <td className="p-4 text-muted-foreground">{report.size}</td>
                      <td className="p-4 text-muted-foreground">{report.date}</td>
                      <td className="p-4 text-right">
                        <Button size="sm" variant="ghost" className="gap-2">
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
