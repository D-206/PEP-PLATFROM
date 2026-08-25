'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Role,
  User,
  Student,
  MarkRecord,
  AttendanceRecord,
  Assignment,
  NotificationItem,
  DirectMessage,
  SystemLog,
  AIInsight,
} from './types';
import {
  INITIAL_USERS,
  INITIAL_STUDENTS,
  INITIAL_MARKS,
  INITIAL_ATTENDANCE,
  INITIAL_ASSIGNMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_MESSAGES,
  INITIAL_LOGS,
} from './store';
import { generateAIInsights } from './ai-engine';
import { parseToken } from './auth';
import { apiClient } from './api-client';

const formatCurrentTime = (): string => {
  const now = new Date();
  let hours = now.getHours();
  const minutes = now.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const minutesStr = minutes < 10 ? '0' + minutes : minutes;
  return `${hours}:${minutesStr} ${ampm}`;
};

interface AppContextType {
  activeRole: Role;
  setActiveRole: (role: Role) => void;
  currentUser: User;
  users: User[];
  students: Student[];
  marks: MarkRecord[];
  attendance: AttendanceRecord[];
  assignments: Assignment[];
  notifications: NotificationItem[];
  messages: DirectMessage[];
  logs: SystemLog[];
  isApiLoading: boolean;
  isBackendConnected: boolean;
  // Auth actions
  loginWithToken: (token: string, user: User) => void;
  registerUserAccount: (user: User, token: string) => void;
  logoutUser: () => void;
  // Content Actions
  addMark: (mark: Omit<MarkRecord, 'id' | 'percentage'>) => void;
  addBulkMarks: (newMarks: Array<{ studentId: string; subjectId: string; examId: string; score: number; maxScore: number; notes?: string }>) => void;
  recordAttendance: (date: string, records: Array<{ studentId: string; status: AttendanceRecord['status']; remarks?: string }>) => void;
  addAssignment: (assignment: Omit<Assignment, 'id' | 'createdAt'>) => void;
  sendNotification: (notif: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => void;
  sendMessage: (msg: Omit<DirectMessage, 'id' | 'timestamp' | 'read'>) => void;
  toggleUserStatus: (userId: string) => void;
  getAIInsightsForStudent: (studentId: string) => AIInsight;
  markNotificationAsRead: (id: string) => void;
  refreshDataFromBackend: () => Promise<void>;
}

const DEFAULT_GUEST_USER: User = {
  id: 'usr-guest-001',
  name: 'PEP User',
  email: 'user@pep.edu',
  role: 'PARENT',
  active: true,
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0] || DEFAULT_GUEST_USER);
  const [activeRole, setActiveRoleState] = useState<Role>('PARENT');

  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [marks, setMarks] = useState<MarkRecord[]>(INITIAL_MARKS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(INITIAL_ATTENDANCE);
  const [assignments, setAssignments] = useState<Assignment[]>(INITIAL_ASSIGNMENTS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [messages, setMessages] = useState<DirectMessage[]>(INITIAL_MESSAGES);
  const [logs, setLogs] = useState<SystemLog[]>(INITIAL_LOGS);

  const [isApiLoading, setIsApiLoading] = useState<boolean>(false);
  const [isBackendConnected, setIsBackendConnected] = useState<boolean>(false);

  // Fetch fresh data from backend database APIs
  const refreshDataFromBackend = async () => {
    setIsApiLoading(true);
    try {
      // Check API Health
      const healthRes = await apiClient.get('/health').catch(() => null);
      if (healthRes && healthRes.data) {
        setIsBackendConnected(true);
      }

      // Fetch Students
      const studentsRes = await apiClient.get('/students').catch(() => null);
      if (studentsRes?.data && Array.isArray(studentsRes.data)) {
        const mappedStudents: Student[] = studentsRes.data.map((s: any) => ({
          id: s.id,
          name: s.name,
          rollNumber: s.rollNumber || s.roll_number || '101',
          classId: 'class-10a',
          className: s.className || s.class_name || 'Grade 10-A',
          parentName: s.parentName || s.parent_name || 'Sunita Sharma',
          parentEmail: s.parentEmail || s.parent_email || 'parent@pep.edu',
          parentPhone: s.parentPhone || s.parent_phone || '+91 98765 43210',
          overallAverage: s.overallAverage || 78.5,
          overallAttendance: s.overallAttendance || 92.0,
          riskLevel: s.riskLevel || 'GOOD',
        }));
        setStudents(mappedStudents);
      }

      // Fetch Marks
      const marksRes = await apiClient.get('/students/marks/all').catch(() => null);
      if (marksRes?.data && Array.isArray(marksRes.data)) {
        const mappedMarks: MarkRecord[] = marksRes.data.map((m: any) => ({
          id: m.id,
          studentId: m.studentId || m.student_id,
          studentName: m.studentName || 'Student',
          classId: 'class-10a',
          subjectId: m.subjectId || 'sub-math',
          subjectName: m.subjectName || m.subject_name || 'Mathematics',
          examId: m.examId || 'ex-qtr',
          examName: m.examName || m.exam_name || 'Quarterly Eval',
          scoreObtained: m.score || m.scoreObtained || 0,
          maxScore: m.maxScore || m.max_score || 100,
          percentage: Math.round(((m.score || m.scoreObtained || 0) / (m.maxScore || m.max_score || 100)) * 100),
          recordedDate: m.date || new Date().toISOString().split('T')[0],
        }));
        setMarks(mappedMarks);
      }

      // Fetch Attendance
      const attRes = await apiClient.get('/students/attendance/all').catch(() => null);
      if (attRes?.data && Array.isArray(attRes.data)) {
        const mappedAtt: AttendanceRecord[] = attRes.data.map((a: any) => ({
          id: a.id,
          studentId: a.studentId || a.student_id,
          studentName: 'Student',
          classId: 'class-10a',
          date: a.date,
          status: a.status || 'PRESENT',
        }));
        setAttendance(mappedAtt);
      }

      // Fetch Assignments
      const asgRes = await apiClient.get('/assignments').catch(() => null);
      if (asgRes?.data && Array.isArray(asgRes.data)) {
        const mappedAsg: Assignment[] = asgRes.data.map((a: any) => ({
          id: a.id,
          title: a.title,
          description: a.description || '',
          subjectName: a.subjectName || a.subject_name || 'General',
          className: a.className || a.class_name || 'Grade 10-A',
          teacherName: a.teacherName || a.teacher_name || 'Prof. Rajesh Sharma',
          dueDate: a.dueDate || a.due_date || '2026-08-30',
          fileName: a.fileName || a.file_name || 'document.pdf',
          fileSize: a.fileSize || a.file_size || '1.2 MB',
          createdAt: new Date().toISOString().split('T')[0],
        }));
        setAssignments(mappedAsg);
      }

      // Fetch Messages
      const msgRes = await apiClient.get('/messages').catch(() => null);
      if (msgRes?.data && Array.isArray(msgRes.data)) {
        const mappedMsg: DirectMessage[] = msgRes.data.map((m: any) => ({
          id: m.id,
          senderId: m.senderId || m.sender_id || 'u2',
          senderName: m.senderName || m.sender_name || 'Teacher',
          senderRole: m.senderRole || m.sender_role || 'TEACHER',
          receiverId: m.receiverId || m.recipientId || m.recipient_id || 'u3',
          receiverName: m.receiverName || m.recipientName || m.recipient_name || 'Parent',
          text: m.text,
          timestamp: m.timestamp || '10:00 AM',
          read: true,
        }));
        setMessages(mappedMsg);
      }

      // Fetch Users
      const usersRes = await apiClient.get('/users').catch(() => null);
      if (usersRes?.data && Array.isArray(usersRes.data)) {
        const mappedUsers: User[] = usersRes.data.map((u: any) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          childId: u.childId || u.child_id || 's1',
          studentId: u.studentId || u.student_id || 's1',
          avatar: u.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
          active: u.active !== undefined ? u.active : true,
        }));
        setUsers(mappedUsers);
      }

      // Fetch Logs
      const logsRes = await apiClient.get('/logs').catch(() => null);
      if (logsRes?.data && Array.isArray(logsRes.data)) {
        const mappedLogs: SystemLog[] = logsRes.data.map((l: any) => ({
          id: l.id,
          user: l.user,
          action: l.action,
          role: l.role,
          timestamp: l.timestamp,
          ipAddress: l.ipAddress || l.ip_address || '127.0.0.1',
        }));
        setLogs(mappedLogs);
      }
    } catch (err) {
      console.warn('[AppContext] Could not connect to Spring Boot backend API. Using local state fallback.');
    } finally {
      setIsApiLoading(false);
    }
  };

  // On Mount: Parse Token & Re-fetch Fresh DB Records
  useEffect(() => {
    const cookies = document.cookie.split(';');
    const tokenCookie = cookies.find((c) => c.trim().startsWith('pep_token='));
    if (tokenCookie) {
      const val = tokenCookie.split('=')[1];
      const parsed = parseToken(val);
      if (parsed) {
        const found = users.find((u) => u.email === parsed.email);
        if (found) {
          setCurrentUser(found);
          setActiveRoleState(found.role);
        }
      }
    }

    refreshDataFromBackend();
  }, []);

  const loginWithToken = (token: string, user: User) => {
    document.cookie = `pep_token=${token}; path=/; max-age=86400; SameSite=Lax`;
    if (typeof window !== 'undefined') localStorage.setItem('pep_token', token);

    setCurrentUser(user);
    setActiveRoleState(user.role);

    setLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        user: user.name,
        action: `User Authenticated & Issued JWT Token (${user.role})`,
        role: user.role,
        timestamp: formatCurrentTime(),
        ipAddress: '127.0.0.1',
      },
      ...prev,
    ]);
  };

  const registerUserAccount = async (user: User, token: string) => {
    setUsers((prev) => [user, ...prev]);
    document.cookie = `pep_token=${token}; path=/; max-age=86400; SameSite=Lax`;
    if (typeof window !== 'undefined') localStorage.setItem('pep_token', token);
    setCurrentUser(user);
    setActiveRoleState(user.role);

    // Save user to backend REST API
    apiClient.post('/auth/register', user).catch(() => null);

    setLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        user: user.name,
        action: `New User Account Registered & JWT Issued (${user.role})`,
        role: user.role,
        timestamp: formatCurrentTime(),
        ipAddress: '127.0.0.1',
      },
      ...prev,
    ]);
  };

  const logoutUser = () => {
    document.cookie = 'pep_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; SameSite=Lax';
    if (typeof window !== 'undefined') {
      localStorage.removeItem('pep_token');
      window.location.href = '/login?logout=true';
    }
  };

  const setActiveRole = (role: Role) => {
    setActiveRoleState(role);
    const userForRole = users.find((u) => u.role === role);
    if (userForRole) {
      setCurrentUser(userForRole);
      const payload = { sub: userForRole.id, email: userForRole.email, role: userForRole.role, name: userForRole.name, iat: Date.now() };
      const token = `pep_jwt_${btoa(JSON.stringify(payload))}`;
      document.cookie = `pep_token=${token}; path=/; max-age=86400; SameSite=Lax`;
      if (typeof window !== 'undefined') localStorage.setItem('pep_token', token);
    }
  };

  const getAIInsightsForStudent = (studentId: string): AIInsight => {
    const targetStudent = students.find((s) => s.id === studentId) || students[0];
    return generateAIInsights(
      targetStudent.id,
      targetStudent.name,
      targetStudent.className,
      marks,
      attendance
    );
  };

  const addMark = async (markData: Omit<MarkRecord, 'id' | 'percentage'>) => {
    const percentage = Math.round((markData.scoreObtained / markData.maxScore) * 100);
    const newMark: MarkRecord = {
      ...markData,
      id: `m-${Date.now()}`,
      percentage,
    };
    setMarks((prev) => [newMark, ...prev]);

    // Persist to backend database via REST API
    apiClient.post('/students/marks', {
      id: newMark.id,
      studentId: newMark.studentId,
      subjectName: newMark.subjectName,
      score: newMark.scoreObtained,
      maxScore: newMark.maxScore,
      examName: newMark.examName,
      date: newMark.recordedDate,
    }).catch(() => null);
  };

  const addBulkMarks = async (newMarksList: Array<{ studentId: string; subjectId: string; examId: string; score: number; maxScore: number; notes?: string }>) => {
    const subjectNames: Record<string, string> = {
      'sub-math': 'Mathematics',
      'sub-phy': 'Physics',
      'sub-chem': 'Chemistry',
      'sub-eng': 'English Literature',
      'sub-cs': 'Computer Science',
    };
    const examNames: Record<string, string> = {
      'ex-ut1': 'Unit Test 1',
      'ex-mid': 'Midterm Exam',
      'ex-ut2': 'Unit Test 2',
      'ex-qtr': 'Quarterly Eval',
    };

    const createdRecords: MarkRecord[] = newMarksList.map((item, idx) => {
      const student = students.find((s) => s.id === item.studentId);
      const percentage = Math.round((item.score / item.maxScore) * 100);
      return {
        id: `m-bulk-${Date.now()}-${idx}`,
        studentId: item.studentId,
        studentName: student?.name || 'Student',
        classId: student?.classId || 'class-10a',
        subjectId: item.subjectId,
        subjectName: subjectNames[item.subjectId] || 'Subject',
        examId: item.examId,
        examName: examNames[item.examId] || 'Exam',
        scoreObtained: item.score,
        maxScore: item.maxScore,
        percentage,
        recordedDate: new Date().toISOString().split('T')[0],
        notes: item.notes,
      };
    });

    setMarks((prev) => [...createdRecords, ...prev]);

    // Bulk save REST API call to backend database
    apiClient.post('/students/marks/bulk', createdRecords.map((m) => ({
      id: m.id,
      studentId: m.studentId,
      subjectName: m.subjectName,
      score: m.scoreObtained,
      maxScore: m.maxScore,
      examName: m.examName,
      date: m.recordedDate,
    }))).catch(() => null);
  };

  const recordAttendance = async (date: string, records: Array<{ studentId: string; status: AttendanceRecord['status']; remarks?: string }>) => {
    const updated: AttendanceRecord[] = records.map((r, idx) => {
      const student = students.find((s) => s.id === r.studentId);
      return {
        id: `att-${Date.now()}-${idx}`,
        studentId: r.studentId,
        studentName: student?.name || 'Student',
        classId: student?.classId || 'class-10a',
        date,
        status: r.status,
        remarks: r.remarks,
      };
    });

    setAttendance((prev) => [...updated, ...prev]);

    // Save attendance records to backend REST API
    records.forEach((r) => {
      apiClient.post('/students/attendance', {
        studentId: r.studentId,
        date,
        status: r.status,
      }).catch(() => null);
    });
  };

  const addAssignment = async (asg: Omit<Assignment, 'id' | 'createdAt'>) => {
    const newAsg: Assignment = {
      ...asg,
      id: `asg-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAssignments((prev) => [newAsg, ...prev]);

    // Save assignment to backend database REST API
    apiClient.post('/assignments', {
      id: newAsg.id,
      title: newAsg.title,
      subjectName: newAsg.subjectName,
      dueDate: newAsg.dueDate,
      description: newAsg.description,
      fileName: newAsg.fileName,
      fileSize: newAsg.fileSize,
    }).catch(() => null);
  };

  const sendNotification = (notif: Omit<NotificationItem, 'id' | 'createdAt' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `notif-${Date.now()}`,
      createdAt: formatCurrentTime(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const sendMessage = async (msg: Omit<DirectMessage, 'id' | 'timestamp' | 'read'>) => {
    const newMsg: DirectMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      timestamp: formatCurrentTime(),
      read: false,
    };
    setMessages((prev) => [...prev, newMsg]);

    // Save direct message to backend REST API
    apiClient.post('/messages', {
      id: newMsg.id,
      senderId: newMsg.senderId,
      senderName: newMsg.senderName,
      recipientId: newMsg.receiverId,
      text: newMsg.text,
      timestamp: newMsg.timestamp,
    }).catch(() => null);
  };

  const toggleUserStatus = async (userId: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, active: !u.active } : u))
    );

    // Persist status change to backend database REST API
    apiClient.put(`/users/${userId}/toggle-status`).catch(() => null);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <AppContext.Provider
      value={{
        activeRole,
        setActiveRole,
        currentUser,
        users,
        students,
        marks,
        attendance,
        assignments,
        notifications,
        messages,
        logs,
        isApiLoading,
        isBackendConnected,
        loginWithToken,
        registerUserAccount,
        logoutUser,
        addMark,
        addBulkMarks,
        recordAttendance,
        addAssignment,
        sendNotification,
        sendMessage,
        toggleUserStatus,
        getAIInsightsForStudent,
        markNotificationAsRead,
        refreshDataFromBackend,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
