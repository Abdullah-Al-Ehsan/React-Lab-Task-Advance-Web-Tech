import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import { navbar } from './data/navbar';
import { students } from './data/students';


function App() {

  return (
    <div className="app">
        <DashboardHeader 
         title="Student DashBoard" tagline="All Student information in one place" navbar={navbar}>
        </DashboardHeader>
        
        <div className="student-grid">
            {
             students.map( (stu, idx) => (
                <StudentCard
                 key={idx}  id={stu.id} name={stu.name} avatar={stu.avatar} 
                 gpa={stu.gpa}  major={stu.major} credits={stu.credits} courses={stu.courses} />
             ))
        }
        </div>
    </div>
  );
}

export default App;