import React from "react";

const DefaultProps =({name = "Monesh", age = "22", country ="India"})=>{

    return(

        <>
        
          <h1>User Profile</h1>
          <p>Name: {name}</p>
          <p>Age: {age}</p>
          <p>Country: {country}</p>
        </>
    )

}
export default DefaultProps