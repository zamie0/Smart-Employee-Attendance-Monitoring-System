import { Header } from '@/components/layout/Header';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { MapPin, Wifi, Navigation, Building2, Home, AlertTriangle } from 'lucide-react';
import { mockEmployees } from '@/data/mockData';

const locations = [
  { id: 1, name: 'Main Office', address: '123 Business Ave, Suite 100', employees: 42, type: 'office' },
  { id: 2, name: 'Remote Workers', address: 'Various Locations', employees: 15, type: 'remote' },
  { id: 3, name: 'Branch Office', address: '456 Commerce St', employees: 5, type: 'office' },
];

export default function LocationTracking() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar activePath="/location" />
        <main className="flex-1 p-4 lg:p-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 animate-fade-in">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold text-foreground">Location Tracking</h2>
              <p className="text-muted-foreground mt-1">Monitor employee locations in real-time</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <Wifi className="w-4 h-4" />
                Wi-Fi Zones
              </Button>
              <Button className="gap-2">
                <MapPin className="w-4 h-4" />
                Add Geofence
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Map Placeholder */}
            <div className="lg:col-span-2 rounded-xl border border-border/50 bg-card shadow-sm overflow-hidden animate-slide-up">
              <div className="relative h-96 bg-gradient-to-br from-primary/5 to-accent/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Navigation className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Interactive Map</h3>
                  <p className="text-muted-foreground text-sm max-w-xs mx-auto">
                    Connect to a mapping service to view real-time employee locations and geofencing zones
                  </p>
                  <Button className="mt-4" variant="outline">
                    Configure Map
                  </Button>
                </div>
                {/* Decorative dots representing employees */}
                <div className="absolute top-20 left-24 w-3 h-3 bg-status-present rounded-full animate-pulse" />
                <div className="absolute top-32 left-40 w-3 h-3 bg-status-present rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                <div className="absolute top-24 left-56 w-3 h-3 bg-status-late rounded-full animate-pulse" style={{ animationDelay: '0.3s' }} />
                <div className="absolute bottom-32 right-32 w-3 h-3 bg-status-present rounded-full animate-pulse" style={{ animationDelay: '0.7s' }} />
                <div className="absolute bottom-24 right-48 w-3 h-3 bg-status-absent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
              </div>
            </div>

            {/* Location Summary */}
            <div className="space-y-4 animate-slide-up" style={{ animationDelay: '100ms' }}>
              <h3 className="font-semibold text-foreground">Locations</h3>
              {locations.map((location, index) => (
                <div 
                  key={location.id}
                  className="rounded-xl border border-border/50 bg-card p-4 shadow-sm animate-fade-in"
                  style={{ animationDelay: `${150 + index * 50}ms` }}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center
                      ${location.type === 'office' ? 'bg-primary/10 text-primary' : 'bg-status-leave/10 text-status-leave'}
                    `}>
                      {location.type === 'office' ? <Building2 className="w-5 h-5" /> : <Home className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{location.name}</p>
                      <p className="text-sm text-muted-foreground">{location.address}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-sm font-medium text-status-present">{location.employees} employees</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Alerts */}
              <div className="rounded-xl border border-status-absent/30 bg-status-absent-bg/50 p-4">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-status-absent mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground">Location Alerts</p>
                    <p className="text-sm text-muted-foreground mt-1">2 employees outside geofence zone</p>
                    <Button variant="link" className="p-0 h-auto text-status-absent mt-2">
                      View Details →
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Check-ins by Location */}
          <div className="mt-8 animate-slide-up" style={{ animationDelay: '200ms' }}>
            <h3 className="font-semibold text-foreground mb-4">Recent Location Check-ins</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {mockEmployees.slice(0, 4).map((employee, index) => (
                <div 
                  key={employee.id}
                  className="rounded-xl border border-border/50 bg-card p-4 shadow-sm animate-fade-in"
                  style={{ animationDelay: `${250 + index * 50}ms` }}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={employee.avatar}
                      alt={employee.name}
                      className="w-10 h-10 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{employee.name}</p>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{employee.location || 'Unknown'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
