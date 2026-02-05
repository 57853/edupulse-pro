import { AttendanceRecord, Marks, Student } from './types';

export const initialStudents: Student[] = [
  { id: '1', name: 'Alex Thompson', email: 'alex.t@edupulse.com', rollNo: 'EP-2024-001', course: 'Computer Science', joinDate: '2024-01-15', status: 'active' },
  { id: '2', name: 'Sarah Jenkins', email: 'sarah.j@edupulse.com', rollNo: 'EP-2024-002', course: 'Data Science', joinDate: '2024-01-18', status: 'active' },
  { id: '3', name: 'Michael Chen', email: 'm.chen@edupulse.com', rollNo: 'EP-2024-003', course: 'Cyber Security', joinDate: '2024-01-22', status: 'active' },
  { id: '4', name: 'Elena Rodriguez', email: 'elena.r@edupulse.com', rollNo: 'EP-2024-004', course: 'Mechanical Engineering', joinDate: '2024-02-01', status: 'inactive' },
  { id: '5', name: 'David Wilson', email: 'd.wilson@edupulse.com', rollNo: 'EP-2024-005', course: 'Computer Science', joinDate: '2024-02-05', status: 'active' },
  { id: '6', name: 'Priya Nair', email: 'priya.n@edupulse.com', rollNo: 'EP-2024-006', course: 'Business Administration', joinDate: '2024-02-12', status: 'active' },
  { id: '7', name: 'Omar Hassan', email: 'omar.h@edupulse.com', rollNo: 'EP-2024-007', course: 'Electrical Engineering', joinDate: '2024-02-18', status: 'active' },
  { id: '8', name: 'Lina Park', email: 'lina.p@edupulse.com', rollNo: 'EP-2024-008', course: 'Fine Arts', joinDate: '2024-02-24', status: 'active' },
  { id: '9', name: 'Sophia Patel', email: 'sophia.p@edupulse.com', rollNo: 'EP-2024-009', course: 'Data Science', joinDate: '2024-03-03', status: 'active' },
  { id: '10', name: 'Noah Grant', email: 'noah.g@edupulse.com', rollNo: 'EP-2024-010', course: 'Cyber Security', joinDate: '2024-03-07', status: 'inactive' },
  { id: '11', name: 'Ivy Morgan', email: 'ivy.m@edupulse.com', rollNo: 'EP-2024-011', course: 'Business Administration', joinDate: '2024-03-11', status: 'active' },
  { id: '12', name: 'Kenji Tanaka', email: 'kenji.t@edupulse.com', rollNo: 'EP-2024-012', course: 'Computer Science', joinDate: '2024-03-16', status: 'active' },
];

export const COURSES = [
  'Computer Science',
  'Data Science',
  'Cyber Security',
  'Mechanical Engineering',
  'Electrical Engineering',
  'Business Administration',
  'Fine Arts'
];

export const SUBJECTS = [
  { id: 'math', label: 'Mathematics' },
  { id: 'science', label: 'Science' },
  { id: 'english', label: 'English' },
  { id: 'history', label: 'History' }
];

const today = new Date().toISOString().split('T')[0];

export const initialAttendance: AttendanceRecord[] = [
  {
    date: today,
    records: {
      '1': 'present',
      '2': 'present',
      '3': 'absent',
      '4': 'present',
      '5': 'present',
      '6': 'present',
      '7': 'absent',
      '8': 'present',
      '9': 'present',
      '10': 'absent',
      '11': 'present',
      '12': 'present',
    }
  }
];

export const initialMarks: Marks[] = [
  { studentId: '1', math: 92, science: 88, english: 85, history: 90 },
  { studentId: '2', math: 86, science: 91, english: 89, history: 84 },
  { studentId: '3', math: 79, science: 83, english: 88, history: 81 },
  { studentId: '4', math: 72, science: 76, english: 70, history: 74 },
  { studentId: '5', math: 95, science: 93, english: 90, history: 92 },
  { studentId: '6', math: 84, science: 82, english: 86, history: 80 },
  { studentId: '7', math: 76, science: 79, english: 78, history: 74 },
  { studentId: '8', math: 88, science: 85, english: 91, history: 87 },
  { studentId: '9', math: 90, science: 92, english: 94, history: 89 },
  { studentId: '10', math: 68, science: 71, english: 73, history: 69 },
  { studentId: '11', math: 82, science: 80, english: 83, history: 81 },
  { studentId: '12', math: 94, science: 96, english: 91, history: 95 },
];
