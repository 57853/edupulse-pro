
import { Student } from './types';

export const initialStudents: Student[] = [
  { id: '1', name: 'Alex Thompson', email: 'alex.t@edupulse.com', rollNo: 'EP-2024-001', course: 'Computer Science', joinDate: '2024-01-15', status: 'active' },
  { id: '2', name: 'Sarah Jenkins', email: 'sarah.j@edupulse.com', rollNo: 'EP-2024-002', course: 'Data Science', joinDate: '2024-01-18', status: 'active' },
  { id: '3', name: 'Michael Chen', email: 'm.chen@edupulse.com', rollNo: 'EP-2024-003', course: 'Cyber Security', joinDate: '2024-01-22', status: 'active' },
  { id: '4', name: 'Elena Rodriguez', email: 'elena.r@edupulse.com', rollNo: 'EP-2024-004', course: 'Mechanical Eng.', joinDate: '2024-02-01', status: 'inactive' },
  { id: '5', name: 'David Wilson', email: 'd.wilson@edupulse.com', rollNo: 'EP-2024-005', course: 'Computer Science', joinDate: '2024-02-05', status: 'active' },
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
