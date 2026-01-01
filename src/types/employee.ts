export type AttendanceStatus = 'present' | 'late' | 'absent' | 'leave';

export interface Employee {
  id: string;
  name: string;
  email: string;
  department: string;
  position: string;
  avatar: string;
  status: AttendanceStatus;
  checkInTime?: string;
  checkOutTime?: string;
  location?: string;
  riskLevel: 'normal' | 'warning' | 'high';
  attendanceScore: number;
}

export interface AttendanceStats {
  present: number;
  late: number;
  absent: number;
  onLeave: number;
  total: number;
}

export interface ActivityLog {
  id: string;
  employeeId: string;
  employeeName: string;
  employeeAvatar: string;
  action: 'check-in' | 'check-out' | 'late-arrival' | 'early-departure' | 'anomaly';
  timestamp: string;
  location?: string;
  details?: string;
}

export interface WeeklyAttendance {
  day: string;
  present: number;
  late: number;
  absent: number;
}
