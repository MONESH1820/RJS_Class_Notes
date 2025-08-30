import React,{useState} from "react"; 

function CounterAppFCO(){
    const [ count,setCount]=useState(0)
    return(

        <>
        <h1>Counter App Fc</h1>
        <p>Count Value -{count}</p>

        <p>
            <button onClick={()=>setCount(count+50)}>Increment</button>

            <button onClick={()=>setCount(0)}>Reset</button>

           <button onClick={()=>setCount(count -50)}>Decrement</button>
        </p>
        </>
    )
}

export default CounterAppFCO