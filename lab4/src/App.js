import React , {useState} from "react";
import CourseList from "./CourseList";
import StudentClass from "./StudentClass";
import StudentFunction from "./StudentFunction";

function App() {
    const [showcourses, setShowCourses] = useState(false);
    const [showStudents, setShowStudents] = useState(false);

    return (
      <div style={{padding:"20px"}}>
        <h1>React Mount and Unmount Example</h1>
        <button onClick={() => setShowCourses(!showcourses)}>Toggle Course List</button>
        <button onClick={() => setShowStudents(!showStudents)}>Toggle Student List</button>
        
        <hr />
        {showcourses && <CourseList/>}
        {showStudents && <StudentClass/>}

        <StudentFunction />
        </div>
    );
  }
  export default App;
