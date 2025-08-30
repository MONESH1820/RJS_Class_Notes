import React,{useRef} from "react";

export default function UnControlledComponent(){

    const inputRef=useRef()

    const handleSubmit=(e)=>{
        e.preventDefault()
        alert(`Submitted Name:${inputRef.current.value}`)
    }


return(
    <>
    <div>
    <h2>UnControlled Component</h2>
    <form onSubmit={handleSubmit}>
        <input type="text" ref={inputRef} placeholder="Enter Your Name"/>
        <button>Submit</button>
    </form>
    </div>
    </>
)

}



