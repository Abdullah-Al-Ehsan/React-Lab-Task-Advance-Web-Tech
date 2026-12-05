import { useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import StudentCard from "./components/StudentCard";
import { navbar } from "./data/navbar";
import { students as studentsData } from "./data/students";
import type { Student } from "./components/StudentCard";
import type { SortOption } from "./components/StudentCard";

function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleToggleFavorite = (id: string, isFavorite: boolean) => {
    setFavoriteIds((prev) =>
      isFavorite
        ? [...prev.filter((x) => x !== id), id]
        : prev.filter((x) => x !== id)
    );
  };

  const q = query.trim().toLowerCase();
  const filteredStudents = students.filter(
    (stu) =>
      stu.name.toLowerCase().includes(q) || stu.major.toLowerCase().includes(q)
  );

  const sortedStudents = [...filteredStudents].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "gpa") return b.gpa - a.gpa;
    return 0;
  });

  const count = filteredStudents.length;
  useEffect(() => {
    if (loading) { document.title = "Dashboard — Loading..."; }
    else { document.title = `Dashboard — ${count} ${count === 1 ? "Student" : "Students"}`; }
  }, [loading, count]);

  return (
    <div className="app">
      <DashboardHeader
        title="Student DashBoard"
        tagline="All Student information in one place"
        navbar={navbar}
        favoriteCount={favoriteIds.length}
      />

      {loading ? (
        <div className="loading-wrapper">
          <span
            className="loading loading-ring loading-md"
            style={{ color: "var(--accent)" }}
          ></span>
          <p>Loading students...</p>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by name or major..."
            />
            <SortControls value={sortBy} onChange={setSortBy} />
          </div>

          {sortedStudents.length === 0 ? (
            <p className="empty">No students match "{query}".</p>
          ) : (
            <div className="student-grid">
              {sortedStudents.map((stu) => (
                <StudentCard
                  key={stu.id}
                  id={stu.id}
                  name={stu.name}
                  avatar={stu.avatar}
                  gpa={stu.gpa}
                  major={stu.major}
                  credits={stu.credits}
                  courses={stu.courses}
                  isFavorite={favoriteIds.includes(stu.id)}
                  onToggleFavorite={handleToggleFavorite}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;