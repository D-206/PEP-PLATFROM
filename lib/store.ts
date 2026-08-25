import {
  User,
  Student,
  Subject,
  ClassGroup,
  Exam,
  MarkRecord,
  AttendanceRecord,
  Assignment,
  NotificationItem,
  DirectMessage,
  SystemLog,
} from './types';

// Initial Users with Seed Logins
export const INITIAL_USERS: User[] = [
  {
    id: 'usr-admin-1',
    name: 'Dr. Eleanor Vance',
    email: 'admin@pep.edu',
    role: 'ADMIN',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150',
    phone: '+1 (555) 019-2831',
    active: true,
  },
  {
    id: 'usr-teacher-1',
    name: 'Prof. Rajesh Sharma',
    email: 'teacher@pep.edu',
    role: 'TEACHER',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    phone: '+1 (555) 014-9922',
    active: true,
    assignedClassIds: ['class-10a'],
  },
  {
    id: 'usr-parent-1',
    name: 'Sarah Jenkins',
    email: 'parent@pep.edu',
    role: 'PARENT',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    phone: '+1 (555) 018-7711',
    active: true,
    childId: 'std-1001',
    childName: 'Alex Jenkins',
  },
];

export const INITIAL_CLASSES: ClassGroup[] = [
  { id: 'class-10a', name: 'Grade 10-A', grade: '10', section: 'A', teacherId: 'usr-teacher-1', teacherName: 'Prof. Rajesh Sharma', totalStudents: 5 },
  { id: 'class-10b', name: 'Grade 10-B', grade: '10', section: 'B', teacherId: 'usr-teacher-2', teacherName: 'Ms. Clara Oswald', totalStudents: 4 },
];

export const INITIAL_SUBJECTS: Subject[] = [
  { id: 'sub-math', name: 'Mathematics', code: 'MATH-101', category: 'STEM' },
  { id: 'sub-phy', name: 'Physics', code: 'PHY-102', category: 'STEM' },
  { id: 'sub-chem', name: 'Chemistry', code: 'CHEM-103', category: 'STEM' },
  { id: 'sub-eng', name: 'English Literature', code: 'ENG-104', category: 'HUMANITIES' },
  { id: 'sub-cs', name: 'Computer Science', code: 'CS-105', category: 'STEM' },
];

export const INITIAL_EXAMS: Exam[] = [
  { id: 'ex-ut1', name: 'Unit Test 1', term: 'Term 1', date: '2026-02-15', maxMarks: 100 },
  { id: 'ex-mid', name: 'Midterm Exam', term: 'Term 1', date: '2026-04-20', maxMarks: 100 },
  { id: 'ex-ut2', name: 'Unit Test 2', term: 'Term 2', date: '2026-06-10', maxMarks: 100 },
  { id: 'ex-qtr', name: 'Quarterly Eval', term: 'Term 2', date: '2026-08-05', maxMarks: 100 },
];

export const INITIAL_STUDENTS: Student[] = [
  {
    id: 'std-1001',
    name: 'Alex Jenkins',
    rollNumber: '1001',
    classId: 'class-10a',
    className: 'Grade 10-A',
    parentName: 'Sarah Jenkins',
    parentEmail: 'parent@pep.edu',
    parentPhone: '+1 (555) 018-7711',
    overallAverage: 54,
    overallAttendance: 72,
    riskLevel: 'CRITICAL',
  },
  {
    id: 'std-1002',
    name: 'Maya Patel',
    rollNumber: '1002',
    classId: 'class-10a',
    className: 'Grade 10-A',
    parentName: 'Aarav Patel',
    parentEmail: 'aarav.p@gmail.com',
    parentPhone: '+1 (555) 019-3344',
    overallAverage: 88,
    overallAttendance: 96,
    riskLevel: 'GOOD',
  },
  {
    id: 'std-1003',
    name: 'David Miller',
    rollNumber: '1003',
    classId: 'class-10a',
    className: 'Grade 10-A',
    parentName: 'Karen Miller',
    parentEmail: 'karen.m@gmail.com',
    parentPhone: '+1 (555) 012-4455',
    overallAverage: 62,
    overallAttendance: 84,
    riskLevel: 'MEDIUM',
  },
  {
    id: 'std-1004',
    name: 'Emma Watson',
    rollNumber: '1004',
    classId: 'class-10a',
    className: 'Grade 10-A',
    parentName: 'George Watson',
    parentEmail: 'gwatson@gmail.com',
    parentPhone: '+1 (555) 011-9988',
    overallAverage: 45,
    overallAttendance: 68,
    riskLevel: 'CRITICAL',
  },
  {
    id: 'std-1005',
    name: 'Liam Johnson',
    rollNumber: '1005',
    classId: 'class-10a',
    className: 'Grade 10-A',
    parentName: 'David Johnson',
    parentEmail: 'djohnson@gmail.com',
    parentPhone: '+1 (555) 017-6655',
    overallAverage: 81,
    overallAttendance: 92,
    riskLevel: 'GOOD',
  },
];

export const INITIAL_MARKS: MarkRecord[] = [
  { id: 'm-1', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-math', subjectName: 'Mathematics', examId: 'ex-ut1', examName: 'Unit Test 1', scoreObtained: 68, maxScore: 100, percentage: 68, recordedDate: '2026-02-16' },
  { id: 'm-2', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-math', subjectName: 'Mathematics', examId: 'ex-mid', examName: 'Midterm Exam', scoreObtained: 56, maxScore: 100, percentage: 56, recordedDate: '2026-04-21' },
  { id: 'm-3', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-math', subjectName: 'Mathematics', examId: 'ex-ut2', examName: 'Unit Test 2', scoreObtained: 44, maxScore: 100, percentage: 44, recordedDate: '2026-06-11' },
  { id: 'm-4', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-math', subjectName: 'Mathematics', examId: 'ex-qtr', examName: 'Quarterly Eval', scoreObtained: 38, maxScore: 100, percentage: 38, recordedDate: '2026-08-06', notes: 'Struggling with Calculus formulas' },

  { id: 'm-5', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-phy', subjectName: 'Physics', examId: 'ex-ut1', examName: 'Unit Test 1', scoreObtained: 72, maxScore: 100, percentage: 72, recordedDate: '2026-02-16' },
  { id: 'm-6', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-phy', subjectName: 'Physics', examId: 'ex-mid', examName: 'Midterm Exam', scoreObtained: 62, maxScore: 100, percentage: 62, recordedDate: '2026-04-21' },
  { id: 'm-7', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-phy', subjectName: 'Physics', examId: 'ex-ut2', examName: 'Unit Test 2', scoreObtained: 51, maxScore: 100, percentage: 51, recordedDate: '2026-06-11' },
  { id: 'm-8', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-phy', subjectName: 'Physics', examId: 'ex-qtr', examName: 'Quarterly Eval', scoreObtained: 48, maxScore: 100, percentage: 48, recordedDate: '2026-08-06' },

  { id: 'm-9', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-chem', subjectName: 'Chemistry', examId: 'ex-qtr', examName: 'Quarterly Eval', scoreObtained: 65, maxScore: 100, percentage: 65, recordedDate: '2026-08-06' },
  { id: 'm-10', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-eng', subjectName: 'English Literature', examId: 'ex-qtr', examName: 'Quarterly Eval', scoreObtained: 78, maxScore: 100, percentage: 78, recordedDate: '2026-08-06' },
  { id: 'm-11', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', subjectId: 'sub-cs', subjectName: 'Computer Science', examId: 'ex-qtr', examName: 'Quarterly Eval', scoreObtained: 82, maxScore: 100, percentage: 82, recordedDate: '2026-08-06' },
];

export const INITIAL_ATTENDANCE: AttendanceRecord[] = [
  { id: 'att-1', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-01', status: 'PRESENT' },
  { id: 'att-2', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-02', status: 'ABSENT', remarks: 'Sick leave' },
  { id: 'att-3', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-05', status: 'ABSENT' },
  { id: 'att-4', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-06', status: 'PRESENT' },
  { id: 'att-5', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-07', status: 'LATE', remarks: '15 mins delayed' },
  { id: 'att-6', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-08', status: 'ABSENT' },
  { id: 'att-7', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-09', status: 'PRESENT' },
  { id: 'att-8', studentId: 'std-1001', studentName: 'Alex Jenkins', classId: 'class-10a', date: '2026-08-12', status: 'PRESENT' },
];

export const INITIAL_ASSIGNMENTS: Assignment[] = [
  {
    id: 'asg-1',
    title: 'Algebra & Calculus Remedial Practice Set',
    description: 'Solve problems 1 through 25 on quadratic equations and derivatives.',
    subjectName: 'Mathematics',
    className: 'Grade 10-A',
    teacherName: 'Prof. Rajesh Sharma',
    dueDate: '2026-08-25',
    fileName: 'Math_Remedial_Set_3.pdf',
    fileSize: '2.4 MB',
    downloadUrl: '#',
    createdAt: '2026-08-10',
  },
  {
    id: 'asg-2',
    title: 'Physics Mechanics Lab Summary',
    description: 'Write a 2-page reflection on Newton’s Laws experiment.',
    subjectName: 'Physics',
    className: 'Grade 10-A',
    teacherName: 'Prof. Rajesh Sharma',
    dueDate: '2026-08-28',
    fileName: 'Physics_Lab_Report_Guide.pdf',
    fileSize: '1.8 MB',
    downloadUrl: '#',
    createdAt: '2026-08-12',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'AI Alert: Weak Subject Flagged for Alex Jenkins',
    message: 'Math score dropped to 38% in Quarterly Eval. Attendance is currently at 72%. Review AI action recommendations now.',
    senderName: 'PEP AI Engine',
    targetRole: 'PARENT',
    createdAt: '2026-08-16 09:30 AM',
    read: false,
    priority: 'HIGH',
  },
];

export const INITIAL_MESSAGES: DirectMessage[] = [
  {
    id: 'msg-1',
    senderId: 'usr-teacher-1',
    senderName: 'Prof. Rajesh Sharma',
    senderRole: 'TEACHER',
    receiverId: 'usr-parent-1',
    receiverName: 'Sarah Jenkins',
    text: 'Hello Mrs. Jenkins, I noticed Alex has missed a couple of Math classes recently. Let us schedule a call.',
    timestamp: '2026-08-16 10:15 AM',
    read: true,
  },
];

export const INITIAL_LOGS: SystemLog[] = [
  { id: 'log-1', user: 'Prof. Rajesh Sharma', action: 'Uploaded Quarterly Exam Marks for Grade 10-A', role: 'TEACHER', timestamp: '2026-08-16 09:28 AM', ipAddress: '192.168.1.45' },
  { id: 'log-2', user: 'PEP AI Engine', action: 'Executed Rule Evaluation: Flagged 2 At-Risk Students in 10-A', role: 'ADMIN', timestamp: '2026-08-16 09:30 AM', ipAddress: 'localhost' },
];
