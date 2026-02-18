export interface Course {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  image: string;
  module: string;
}

export interface Feedback {
  id: string;
  instructor: string;
  avatar: string;
  content: string;
  timeAgo: string;
}

export interface User {
  name: string;
  id: string;
  grade: string;
  avatar: string;
  gpa: number;
  attendance: number;
}
