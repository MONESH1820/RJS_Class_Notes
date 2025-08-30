import React,{useState} from "react";

function Students(){

   const originalData = [

        {id:1,name:"Monesh",grade:"A"},

        {id:2,name:"Naveen",grade:"B+"},

        {id:3,name:"Kishore",grade:"A"},

        {id:4,name:"Robert",grade:"A+"},

        {id:5,name:"Raahul",grade:"B"},

        {id:6,name:"Mathew",grade:"B+"},
   ];

    const [students,setStudents]=useState(originalData)

    
//  DeleteAll Student

    const deleteAll =() => {
        setStudents([]);
    }


    // Delete a particular student 

    const deleteStudent =(id) => {
        setStudents(students.filter((student) => student.id !== id))
    }


    const restoreList =() => {
        setStudents(originalData)
    }

    return(

        <>


        <h2>Student Lists</h2>

        <ul>
            {
                students.map((student)=>(
                    <li key={student.id}>ID - {student.id} Name - {student.name} Grade -{student.grade}
                       <button onClick={()=> deleteStudent(student.id)}>Delete</button>
                    </li>

                
                ))
            }
        </ul>

        <button onClick={deleteAll}>Delete -All</button>

        <button onClick={restoreList}>Restore</button>
        </>

    )
}

export default Students
