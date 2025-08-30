import React from "react";

function ReactTable(){

    const data =[

        {
            fname:"Monesh",
            lname:"Jr"
        },
        {
            fname:"Kishore",
            lname:"Kumar"

        },
        {
            fname:"Nithin",
            lname:"Robert"
        },
    ]

    return(
        <>
        <table>
            <thead>
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((val,i)=>
                    <tr key={i}>
                         <td>{val.fname}</td>
                         <td>{val.lname}</td>
                    </tr>
                    )
                }
            </tbody>
        </table>
        
        </>
    )

    

}

export default ReactTable