import React, { useState } from "react"
import axios from 'axios'
import { Link, useNavigate, useParams } from "react-router-dom";



function Update() {

    const {id} = useParams();

    const [existingvalues, setExistingvalues] = useState([]);
    const [values, setValues] = useState({
        name:"",
        email:"",
        phone:""
    });

    const navigate = useNavigate();

    axios.get("http://localhost:8000/users/"+id)
        .then(res => {
            setExistingvalues((res.data));
        })
        .catch((err) => console.log(err.message));

    const handleUpdate = (event) => {
        event.preventDefault();

        axios.put("http://localhost:8000/users/"+id, values)
            .then(res => {
                console.log(res);
                navigate("/");
            })
            .catch((err) => console.log(err.message));
    }

    return (

        <div className='d flex w-100 vh-100 justify-content-center align-items-center bg-light'>
            <div className="w-50 border bg-white shadow px-5 pt-3 pb-5 rounded">
                <h1>Update user</h1>
                <form onSubmit={handleUpdate}>
                    <div className="mb-2">
                        <label htmlFor="name">Name:</label>
                        <input type="text" name="name" className="form-control" placeholder="enter name" value={existingvalues.name} onChange={(e) => { setValues({ ...values, name: e.target.value }) }} />
                    </div>
                    <div className="mb-2">
                        <label htmlFor="email">Email:</label>
                        <input type="email" name="email" className="form-control" placeholder="enter email" value={(existingvalues.email)} onChange={(e) => { setValues({ ...values, email: e.target.value }) }} />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="phone">Phone:</label>
                        <input type="text" name="phone" className="form-control" placeholder="enter phone" value={(existingvalues.phone)} onChange={(e) => { setValues({ ...values, phone: e.target.value }) }} />
                    </div>
                    <button className="btn btn-success">Update</button>
                    <Link to="/" className="btn btn-primary ms-3" >Back</Link>
                </form>
            </div>

        </div>
    )
}
export default Update;