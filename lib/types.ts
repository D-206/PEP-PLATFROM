export type Role = 'ADMIN' | 'TEACHER' | 'PARENT';

export type RiskLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'GOOD';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  active: boolean;
  assignedClassIds?: string[];
  assignedStudentIds?: string[];
  childId?: string; // for Parent view
  childName?: string;
}


export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  classId: string;
  className: string;
  parentName: string;
  parentEmail: string;
  parentPhone: string;
  overallAverage: number;
  overallAttendance: number;
  riskLevel: RiskLevel;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  category: string;
}

export interface ClassGroup {
  id: string;
  name: string;
  grade: string;
  section: string;
  teacherId: string;
  teacherName: string;
  totalStudents: number;
}

export interface Exam {
  id: string;
  name: string;
  term: string;
  date: string;
  maxMarks: number;
}

export interface MarkRecord {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  subjectId: string;
  subjectName: string;
  examId: string;
  examName: string;
  scoreObtained: number;
  maxScore: number;
  percentage: number;
  recordedDate: string;
  notes?: string;
}

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  classId: string;
  date: string;
  status: AttendanceStatus;
  remarks?: string;
}

export interface WeakSubjectFlag {
  subjectId: string;
  subjectName: string;
  currentScore: number;
  previousScore?: number;
  scoreChange?: number;
  riskReason: string;
  status: 'CRITICAL' | 'HIGH' | 'WARNING';
}

export interface ActionableRecommendation {
  id: string;
  subjectName: string;
  title: string;
  category: 'PRACTICE_SHEET' | 'TUTORIAL' | 'REMEDIAL' | 'TEACHER_MEETING';
  description: string;
  resourceUrl?: string;
  estimatedTime?: string;
}

export interface AIInsight {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  generatedAt: string;
  riskLevel: RiskLevel;
  overallAverage: number;
  attendancePercentage: number;
  attendanceAlert: boolean;
  attendanceAlertReason?: string;
  weakSubjects: WeakSubjectFlag[];
  recommendations: ActionableRecommendation[];
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  subjectName: string;
  className: string;
  teacherName: string;
  dueDate: string;
  fileName?: string;
  fileSize?: string;
  downloadUrl?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  senderName: string;
  targetRole: 'ALL' | 'PARENT' | 'TEACHER';
  targetClass?: string;
  createdAt: string;
  read: boolean;
  priority: 'HIGH' | 'NORMAL' | 'LOW';
}

export interface DirectMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: Role;
  receiverId: string;
  receiverName: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface SystemLog {
  id: string;
  user: string;
  action: string;
  role: Role;
  timestamp: string;
  ipAddress: string;
}

export interface JwtSession {
  token: string;
  user: User;
}
