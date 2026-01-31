
export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  passwordHash: string;
  phone?: string;
  dob?: string;
  gender?: 'Male' | 'Female' | 'Other';
  bio?: string;
  profilePic?: string;
  createdAt: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  rollNo: string;
  course: string;
  joinDate: string;
  status: 'active' | 'inactive';
}

export interface AttendanceRecord {
  date: string;
  records: Record<string, 'present' | 'absent'>;
}

export interface Marks {
  studentId: string;
  math: number;
  science: number;
  english: number;
  history: number;
}

export enum Page {
  Dashboard = 'dashboard',
  Students = 'students',
  Attendance = 'attendance',
  Marks = 'marks',
  Settings = 'settings',
  Profile = 'profile'
}
