export interface Student {
  id: string;
  name: string;
  avatar: string;
  gpa: number;
  major: string;
  credits: number;
  courses: { name: string; color: string }[];
}

export type SortOption = "default" | "name" | "gpa";