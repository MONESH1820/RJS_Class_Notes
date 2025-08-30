import React, { useState } from "react";


function Protien(){

    const [bodyweight,setBodyweight]=useState("");
    const [grams,setGrams]=useState("");


    const convertTograms=()=>{
         const b = (parseFloat(bodyweight)*2);
         setGrams(b.toFixed(2));
       

    }

    return(

        <>

        <div className="container1 mt-5  p-4 rounded shadow w-50  d-flex align-items center ">

            <h1 className="text-center">Protien Gram Per Day </h1>
            
            <input  className=" p-4" type="number" placeholder="Enter Your BodyWeight Kg" value={bodyweight}
            onChange={(e) => setBodyweight(e.target.value)}
            />
            
            <button onClick={convertTograms}></button>

            {
                bodyweight &&
                (
                    <p>
                        {bodyweight} = {grams}
                    </p>
                )
                
                    

                
            }

         </div>
        
        </>
    )


}

export default Protien