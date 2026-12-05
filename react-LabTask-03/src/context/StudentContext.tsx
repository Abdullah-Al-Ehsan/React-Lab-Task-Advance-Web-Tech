/* eslint-disable react-refresh/only-export-components */


import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { students as studentsData } from "../data/students";
import type { Student, SortOption } from "../types";

const STORAGE_KEY = "student-dashboard:students";


const loadSavedStudents = (): Student[] | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Student[]) : null;
  } catch {
    return null;
  }
};

interface StudentContextValue {
  loading: boolean;
  students: Student[];
  sortedStudents: Student[];
  addStudent: (student: Student) => void;
  removeStudent: (id: string) => void;
  query: string;
  setQuery: (query: string) => void;
  sortBy: SortOption;
  setSortBy: (option: SortOption) => void;
  favoriteIds: string[];
  toggleFavorite: (id: string) => void;
}

export const StudentContext = createContext<StudentContextValue | null>(null);

export const StudentProvider = ({ children }: { children: ReactNode }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);


  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(loadSavedStudents() ?? studentsData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    if (loading) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
    } catch {
      // 
    }
  }, [students, loading]);

  const toggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const addStudent = (student: Student) => {
    setStudents((prev) => [...prev, student]);
  };

  const removeStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));

    setFavoriteIds((prev) => prev.filter((x) => x !== id));
  };


  const q = query.trim().toLowerCase();
  const sortedStudents = students
    .filter(
      (stu) =>
        stu.name.toLowerCase().includes(q) ||
        stu.major.toLowerCase().includes(q)
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "gpa") return b.gpa - a.gpa;
      return 0;
    });

  return (
    <StudentContext.Provider value={{
        loading,
        students,
        sortedStudents,
        addStudent,
        removeStudent,
        query,
        setQuery,
        sortBy,
        setSortBy,
        favoriteIds,
        toggleFavorite,
      }}
    > { children } </StudentContext.Provider>
  );
};

export const useStudents = () => {
  const ctx = useContext(StudentContext);
  if (!ctx) throw new Error("useStudents must be used inside StudentProvider");
  return ctx;
};