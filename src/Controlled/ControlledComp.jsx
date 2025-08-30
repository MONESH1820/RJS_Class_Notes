import React , {useState} from "react";

export default function ControlledComponent(){

    const [name,setName]=useState("")

    const handleChange=(e)=>{
        setName(e.target.value)
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        alert(`Submitted Name : ${name}`)
    }


    return(
        <>
        <div>
            <h1>Controlled Component</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" value={name} onChange={handleChange} placeholder="Enter Your Name " />
                <button type="submit">Submit</button>
            </form>

            <p>Typed Value:<b>{name}</b></p>


        </div>
        
        
        </>
    )

}