export type View = 'schedule' | 'add' | 'buddies' | 'profile' | 'chat';

export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  qrCode: string;
  phone?: string;
}

export interface DanceClass {
  id: string;
  name: string;
  style: string;
  teacher: string;
  startTime: string;
  endTime: string;
  location: string;
  studio: string;
  musicLink?: string;
  videoLink?: string;
  privacy: 'private' | 'buddies' | 'public';
  date: string; // ISO date string (YYYY-MM-DD)
  teacherAvatar?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text?: string;
  type: 'text' | 'emoji' | 'voice';
  timestamp: number;
  duration?: number; // for voice
}

export interface Buddy extends User {
  status: string;
  lastMessage?: string;
  unreadCount?: number;
}

export interface WeeklyStats {
  totalHours: number;
  calories: number;
  mainStyle: string;
  aiReview: string;
  dailyHours: { day: string; hours: number }[];
}
