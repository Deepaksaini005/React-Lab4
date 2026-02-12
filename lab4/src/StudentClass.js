import { Component } from "react";

class StudentClass  extends Component{
    componentDidMount(){
        console.log("StudentClass Component Mounted");
    }
    componentWillUnmount(){
        console.log("StudentClass Component Unmounted");
    }
    render (){
        const students =[
            {name:"Alice" , age :20},
            {name:"Rob" , age :30},
            {name:"Shyam" , age: 40}
        ];
        return (
            <div>

                <h3> Student List (Class Component)</h3>
                <ul>
                    {students.map((student , index )=>(
                        <li key ={index}>
                            {student.name}-{student.age}years
                        </li>
                    ))}
                </ul>
            </div>
        );
    }
}
export default StudentClass;