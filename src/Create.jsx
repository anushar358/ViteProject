import { useState } from "react";
import { addUser } from "./UserReducer";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
const navigate= useNavigate;



function Create() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")

    const dispatch=useDispatch();
    const users = useSelector((state)=>state.users);

    const handleSubmit = (event) => {
        event.preventDefault();
        dispatch(addUser({id:users[users.length-1].id+1,name,email}));
        navigate("/")
    }
    return (
        <div className='d flex w-100 vh-100 justify-content-center align-items-center'>
            <div className="w-50 border bg-secondary text-white p-5">
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlfor="name">Name:</label>
                        <input type="text" name="name" className="form-control" placeholder="enter name" onChange={(e) => { setName(e.target.value) }} />
                    </div>
                    <div>
                        <label htmlfor="email">Email:</label>
                        <input type="text" name="email" className="form-control" placeholder="enter email" onChange={(e) => { setEmail(e.target.value) }} />
                    </div><br />
                    <button className="btn btn-info">Submit</button>
                </form>
            </div>
            <h1>Add user</h1>
        </div>
    );
}

export default Create;