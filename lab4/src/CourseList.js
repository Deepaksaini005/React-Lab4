import React , {Component} from "react";
class CourseList extends  Component{
    render (){
        const courses =[
            "Web Development",
            "Cyber security ",
            "React Js",
            "Machine  Learning"
        ];
        return(
            <div>

            <h2>Couses :</h2>
            <ul>
                {courses.map((course , index)=> (
                    <li key = {index}> {course}</li>
                ))}
            </ul>
            </div>
        );
    }
}
export default CourseList;