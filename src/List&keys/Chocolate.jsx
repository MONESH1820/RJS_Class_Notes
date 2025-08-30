// List - A collection of data ( Array or Array Object) render using .map()

// Key - Special prop used by react to identify list items uniquely and efficently during rendering

import React from "react";

function Chocolate(){

    const chocolates=["DairyMilk","Kitkat","5star","MilkyBar","Perk","Snickers","Galaxy","Bournville"]
  
    return(

        <>
        <h1>List of Chocolates</h1>

        {/* Ul unorder list */}

        <ul>

            {
                chocolates.map((chocolate,index)=>(

                    <li key={index}>{chocolate}</li>
                ))
            }
        </ul>

        {/* Ol Order list */}

        <ol>
            {
                chocolates.map((chocolate,index)=>(
                    <li key={index}>{chocolate}</li>
                ))
            }
        </ol>

        <select>

            <option>Please Select Any Chololates You Want</option>

            {
                chocolates.map((chocolate,index)=>(

                    <option key={index}>{chocolate}</option>
                ))
            }
        </select>


        </>
    )
    

}

export default Chocolate