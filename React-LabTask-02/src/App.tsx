import { useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import SearchBar from "./components/SearchBar";
import StudentCard from "./components/StudentCard";
import { navbar } from "./data/navbar";
import { students as studentsData } from "./data/students";
import type { Student } from "./components/StudentCard";


function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudents(studentsData);
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const q = query.trim().toLowerCase();
  const filteredStudents = students.filter(
    (stu) =>
      stu.name.toLowerCase().includes(q) || stu.major.toLowerCase().includes(q)
  );


  return (

    <div className="app">
      <DashboardHeader
        title="Student DashBoard"
        tagline="All Student information in one place"
        navbar={navbar}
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
        <div>
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search by name or major..."
          />

          {filteredStudents.length === 0 ? (
            <p className="empty">No students match "{query}".</p>
          ) : (
            <main className="student-grid">
              {filteredStudents.map((stu) => (
                <StudentCard key={stu.id}  id={stu.id} name={stu.name} avatar={stu.avatar}   gpa={stu.gpa}
                  major={stu.major}  credits={stu.credits} courses={stu.courses} />
              ))}
            </main>
          )}
        </div>
      )}
    </div>
  );
}

export default App;