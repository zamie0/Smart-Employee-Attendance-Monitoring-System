import { cn } from '@/lib/utils';
import { 
  LayoutDashboard, 
  Users, 
  Calendar, 
  BarChart3, 
  Settings, 
  Shield,
  MapPin,
  Clock,
  FileText,
  AlertCircle
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
  badge?: number;
}

const navItems: NavItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Users, label: 'Employees', href: '/employees', badge: 62 },
  { icon: Clock, label: 'Attendance', href: '/attendance' },
  { icon: Calendar, label: 'Leave Management', href: '/leave' },
  { icon: MapPin, label: 'Location Tracking', href: '/location' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: AlertCircle, label: 'Anomalies', href: '/anomalies', badge: 3 },
  { icon: FileText, label: 'Reports', href: '/reports' },
];

const bottomNavItems: NavItem[] = [
  { icon: Shield, label: 'Security', href: '/security' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

interface SidebarProps {
  activePath?: string;
}

export function Sidebar({ activePath }: SidebarProps) {
  const location = useLocation();
  const currentPath = activePath || location.pathname;

  return (
    <aside className="hidden lg:flex flex-col w-64 border-r border-border/50 bg-card/50 backdrop-blur-sm min-h-[calc(100vh-64px)]">
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <NavLink key={item.href} item={item} isActive={currentPath === item.href} />
        ))}
      </nav>
      
      <div className="p-4 border-t border-border/50 space-y-1">
        {bottomNavItems.map((item) => (
          <NavLink key={item.href} item={item} isActive={currentPath === item.href} />
        ))}
      </div>
    </aside>
  );
}

function NavLink({ item, isActive }: { item: NavItem; isActive: boolean }) {
  const Icon = item.icon;
  
  return (
    <Link
      to={item.href}
      className={cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
        isActive
          ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
          : 'text-muted-foreground hover:bg-muted hover:text-foreground'
      )}
    >
      <Icon className="w-5 h-5" />
      <span className="flex-1">{item.label}</span>
      {item.badge && (
        <span className={cn(
          'px-2 py-0.5 rounded-full text-xs font-semibold',
          isActive
            ? 'bg-primary-foreground/20 text-primary-foreground'
            : 'bg-muted-foreground/20 text-muted-foreground'
        )}>
          {item.badge}
        </span>
      )}
    </Link>
  );
}
