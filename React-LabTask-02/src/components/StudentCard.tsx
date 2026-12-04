import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";


export interface Student {
    name: string, 
    id: string, 
    avatar: string, 
    gpa: number, 
    major: string,
    credits: number,
    courses: {
        name: string,
        color: string
    }[]
}

const StudentCard = ({name, id, avatar, gpa, major, credits, courses}: Student) => {
    


    return (
     <div className="card">
       <div className="profile">
        <img className="avatar" src={avatar} alt={`${name}'s avatar`} />
           <div className="info">
             <p> Name: {name} </p>
             <p> Id: {id} </p>
             <p> Major: {major} </p>
           </div>
        </div>

        <div className="stats">
            <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
            <StatBadge label="Credits" value={credits}></StatBadge>
        </div>

        <div className="courses">
            {
              courses.map( (course, idx) => 
               <CourseTag  key={idx}  courseName={course.name}  color={course.color} />)
            }
        </div>
    </div>

    );
};

export default StudentCard;