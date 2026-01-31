
import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { Students } from './pages/Students';
import { Attendance } from './pages/Attendance';
import { MarksView } from './pages/MarksView';
import { SettingsPage } from './pages/SettingsPage';
import { ProfilePage } from './pages/ProfilePage';
import { Login } from './pages/Login';
import { Page, Student, AttendanceRecord, Marks, User } from './types';
import { initialStudents } from './constants';
import { StudentModal } from './components/StudentModal';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [marks, setMarks] = useState<Marks[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Mobile UI State
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  // Global Modal State for Admissions
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

  useEffect(() => {
    const storedAuthUser = localStorage.getItem('edu_current_user');
    if (storedAuthUser) {
      setCurrentUser(JSON.parse(storedAuthUser));
      setIsAuthenticated(true);
    }

    const storedStudents = localStorage.getItem('edu_students');
    const storedAttendance = localStorage.getItem('edu_attendance');
    const storedMarks = localStorage.getItem('edu_marks');

    setStudents(storedStudents ? JSON.parse(storedStudents) : initialStudents);
    setAttendance(storedAttendance ? JSON.parse(storedAttendance) : []);
    setMarks(storedMarks ? JSON.parse(storedMarks) : []);
    
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem('edu_students', JSON.stringify(students));
      localStorage.setItem('edu_attendance', JSON.stringify(attendance));
      localStorage.setItem('edu_marks', JSON.stringify(marks));
    }
  }, [students, attendance, marks, isLoading]);

  const handleLogin = (user: User | null) => {
    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      localStorage.setItem('edu_current_user', JSON.stringify(user));
    } else {
      setCurrentUser(null);
      setIsAuthenticated(false);
      localStorage.removeItem('edu_current_user');
      setCurrentPage(Page.Dashboard);
    }
  };

  const updateProfile = (updatedUser: User) => {
    setCurrentUser(updatedUser);
    localStorage.setItem('edu_current_user', JSON.stringify(updatedUser));
    
    const users: User[] = JSON.parse(localStorage.getItem('edu_users') || '[]');
    const updatedUsers = users.map(u => u.id === updatedUser.id ? updatedUser : u);
    localStorage.setItem('edu_users', JSON.stringify(updatedUsers));
  };

  const addStudent = (student: Student) => {
    setStudents(prev => [student, ...prev]);
  };

  const updateStudent = (updatedStudent: Student) => {
    setStudents(prev => prev.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const deleteStudent = (id: string) => {
    if(window.confirm("Are you sure you want to delete this student?")) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    setIsSidebarOpen(false); // Close mobile menu on navigation
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <Dashboard 
          students={students} 
          attendance={attendance} 
          onNewAdmission={() => setIsAdmissionModalOpen(true)}
        />;
      case Page.Students:
        return <Students 
          students={students} 
          onAdd={() => setIsAdmissionModalOpen(true)} 
          onUpdate={updateStudent} 
          onDelete={deleteStudent} 
        />;
      case Page.Attendance:
        return <Attendance 
          students={students} 
          attendance={attendance} 
          onUpdate={(date, id, status) => {
            setAttendance(prev => {
              const existing = prev.findIndex(a => a.date === date);
              if (existing > -1) {
                const updated = [...prev];
                updated[existing].records[id] = status;
                return updated;
              }
              return [...prev, { date, records: { [id]: status } }];
            });
          }} 
        />;
      case Page.Marks:
        return <MarksView 
          students={students} 
          marks={marks} 
          onUpdate={(m) => {
            setMarks(prev => {
              const idx = prev.findIndex(item => item.studentId === m.studentId);
              if (idx > -1) {
                const updated = [...prev];
                updated[idx] = m;
                return updated;
              }
              return [...prev, m];
            });
          }} 
        />;
      case Page.Settings:
        return <SettingsPage />;
      case Page.Profile:
        return <ProfilePage user={currentUser!} onUpdate={updateProfile} />;
      default:
        return <Dashboard students={students} attendance={attendance} onNewAdmission={() => setIsAdmissionModalOpen(true)} />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 overflow-hidden font-jakarta">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[50] lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <Sidebar 
        currentPage={currentPage} 
        onNavigate={navigateTo} 
        onLogout={() => handleLogin(null)} 
        user={currentUser}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-h-screen relative overflow-y-auto">
        <Header 
          activePage={currentPage} 
          user={currentUser} 
          onNavigate={navigateTo} 
          onMenuClick={() => setIsSidebarOpen(true)}
        />
        <main className="flex-1 p-4 md:p-6 lg:p-10 max-w-7xl mx-auto w-full">
          {renderPage()}
        </main>
      </div>

      {/* Global Admission Modal */}
      {isAdmissionModalOpen && (
        <StudentModal 
          onClose={() => setIsAdmissionModalOpen(false)} 
          onSubmit={(s) => {
            addStudent(s);
            setIsAdmissionModalOpen(false);
          }}
        />
      )}
    </div>
  );
};

export default App;
