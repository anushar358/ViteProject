import React, { useEffect, useState } from "react"
import axios from 'axios'
import { Link, useParams } from "react-router-dom";


function Read()
{

     const [data, setData] = useState([]);
     const {id} =useParams();
     console.log({id}); // gets id from url

    useEffect(() => {
        axios.get("http://localhost:8000/users/"+ id)
            .then(res => setData(res.data))
            .catch((err) => console.log(err.message));
    }, [])

    return (

       <div className='d flex w-100 vh-100 justify-content-center align-items-center bg-light'>
            <div className="w-50 border bg-white shadow px-5 pt-3 pb-5 rounded">
                <h1>Details of  user</h1>
               
                    <div className="mb-2">
                        
                        <strong> Name={data.name} </strong>
                    </div>
                    <div className="mb-2">
                         <strong> Email={data.email} </strong>
                    </div>
                    <div className="mb-3">
                        <strong> Phone={data.phone} </strong>
                    </div>

                    <Link to={`/update/${id}`} className="btn btn-primary ms-3" >Edit</Link>
                    <Link to="/" className="btn btn-primary ms-3" >Back</Link>
               
            </div>

        </div>
    )
}
export default Read;