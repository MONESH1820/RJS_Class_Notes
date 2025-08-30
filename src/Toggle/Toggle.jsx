import React, { useState } from "react";

function Toggle(){

    const [isVisible,setIsVisible]= useState(true)

    return(

        <>

        <button onClick={()=>setIsVisible(!isVisible)}>

            {
               isVisible? "Hide":"Show"
            } Message 

        </button>

        {
            isVisible && <h1>Welcome to My Home</h1>
        } 

        </>
    )
}

export default Toggle


















// function Toggle(){

//     const [isVisible, setIsVisibile]= useState(true)

//     return(
//         <>

//         <button onClick={()=>setIsVisibile(!isVisible)}>
//             {
//                 isVisible ? "Hide" : "Show"
//             }
//             Message
//         </button>
// -
//         {
//             isVisible && <h1>Welcome to the Amazon App</h1>
//         }
//         </>
//     )

// }

// export default Toggle