


interface CourseTagProps {

    courseName : string , 
    color : string
}

const CourseTag = ( { courseName , color } : CourseTagProps ) => {
    
    return (
        <div className="course-tag" style={ {color:color} }>
            <p> {courseName} </p>
        </div>
    );
};

export default CourseTag;