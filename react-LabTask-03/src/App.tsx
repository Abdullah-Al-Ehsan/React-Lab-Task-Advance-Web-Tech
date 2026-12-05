import { useEffect } from "react";
import DashboardHeader from "./components/DashboardHeader";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import StudentCard from "./components/StudentCard";
import { navbar } from "./data/navbar";
import { useStudents } from "./context/StudentContext";
import AddStudentForm from "./components/AddStudentForm";



function App() {
  const { loading, sortedStudents, query, favoriteIds } = useStudents();

  const count = sortedStudents.length;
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
          <AddStudentForm />

          <div className="toolbar">
            <SearchBar placeholder="Search by name or major..." />
            <SortControls />
          </div>

          {sortedStudents.length === 0 ? (
            <p className="empty">
              {query ? `No students match "${query}".` : "No students yet. Add one above."}
            </p>
          ) : (
            <div className="student-grid">
              {sortedStudents.map((stu) => (
                <StudentCard key={stu.id} {...stu} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;