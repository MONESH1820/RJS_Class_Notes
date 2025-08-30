import React, {useState} from "react";

function StateFunctionalComponent(){

    const [msg, setMsg]=useState("Welcome To The Game Monesh")
    return(
        <>
        <h1>State - Hook - useState() Example Program</h1>
        <p> {msg}</p>

        <p>
            <button onClick={()=>setMsg("Visit The Diamond Store")}>Click Me</button>
            <button onClick={()=>setMsg("Welcome To The Game Monesh")}>Reset</button>
        </p>
        </>
    )
}
export default StateFunctionalComponent