import { useState } from "react";
import CourseTag from "./CourseTag";
import StatBadge from "./StatBadge";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa";
export type SortOption = "default" | "name" | "gpa";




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


interface StudentCardProps extends Student {
    isFavorite: boolean;
    onToggleFavorite: (id: string, isFavorite: boolean) => void;
}




const StudentCard = ({ name, id, avatar, gpa, major, credits, courses, isFavorite,
    onToggleFavorite, }: StudentCardProps) => {


    const [favorite, setFavorite] = useState(isFavorite);
    const handleToggle = () => {
        const next = !favorite;
        setFavorite(next);
        onToggleFavorite(id, next);
    };

    return (

        <div className="card">
            <button type="button"
                className={`fav-btn ${favorite ? "active" : ""}`}
                onClick={handleToggle}
                aria-pressed={favorite}
                aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
            >  {favorite ? <FaHeart /> : <CiHeart />}
            </button>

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
                    courses.map((course, idx) =>
                        <CourseTag key={idx} courseName={course.name} color={course.color} />)
                }
            </div>
        </div>

    );
};

export default StudentCard;