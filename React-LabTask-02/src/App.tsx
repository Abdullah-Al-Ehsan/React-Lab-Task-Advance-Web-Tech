import { useEffect, useState } from "react";
import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import { navbar } from './data/navbar';
import { students as studentsData } from './data/students';
import type { Student } from "./components/StudentCard";


function App() {

  const [students, setStudent] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStudent(studentsData);
      setLoading(false);
    }, 1500)

    return () => clearTimeout(timer);
  }, [])


  return (

    <div className="app">
      <DashboardHeader
        title="Student DashBoard" tagline="All Student information in one place" navbar={navbar}>
      </DashboardHeader>

      {
        loading ? (<div className="loading-wrapper">
          <span
            className="loading loading-ring loading-md"
            style={{ color: "var(--accent)" }}
          ></span>
          <p>Loading students...</p>
         </div>) :
          <div className="student-grid">
            {
              students.map((stu, idx) => (
                <StudentCard
                  key={idx} id={stu.id} name={stu.name} avatar={stu.avatar}
                  gpa={stu.gpa} major={stu.major} credits={stu.credits} courses={stu.courses} />
              ))
            }
          </div>
      }

    </div>
  );
}

export default App;