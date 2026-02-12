import React , {useEffect} from "react";
function StudentFunction(){
    useEffect(()=>{
        console.log("Functional component Mounted");
        return ()=>{
            console.log("Functional componetn Unmounted");
        };
    },[]);
    const students =[
        {name :"Ayesha", age:30},
        {name :"Rina", age:20}

    ];

    return(
        <div> 
            <h3>
                Student List (Functional Component)
            </h3>
            <ul>
                {students.map((student , index)=>(
                    <li key ={index}>
                        {student.name}-{student.age}years
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default StudentFunction;