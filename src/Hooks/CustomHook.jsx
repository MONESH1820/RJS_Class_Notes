// Custom Hook

import React,{useState} from "react";

function UseCounter(intialValue=0){

    const[count,setCount]=useState(intialValue)

    const increment=()=>{
        setCount(count+100);
    }
    const decrement=()=>{
        setCount(count-100);
    } 
    const reset=()=>{
        setCount(intialValue);

    }
    return{count,increment,decrement,reset}

   
}
export default UseCounter