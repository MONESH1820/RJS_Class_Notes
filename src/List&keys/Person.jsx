import React, { useState } from "react";

function Person(){

    const [user,setUser]=useState({

        name:"Monesh N",

        age: 22,

        dob: "18/02/2003",

        gender:"Male",

        email:"monesh2318@gmail.com"
    })

    return(

        <>
        <ul>
            <li>Name:{user.name}</li>

            <li>Age:{user.age}</li>

            <li>Dob:{user.dob}</li>

            <li>Gender:{user.gender}</li>

            <li>Email:{user.email}</li>
        </ul>
        </>
    )
}
export default Person