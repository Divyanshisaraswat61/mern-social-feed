import API from "../config";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {

const navigate = useNavigate();

const [form, setForm] = useState({

    name:"",
    email:"",
    password:""

})

//input field ki value update krne ke liye

const handleChange=(e)=>{

    setForm({

        ...form,

        [e.target.name]:e.target.value

    })

}


//register API call

const handleSubmit=(e)=>{

    e.preventDefault();

  axios.post(`${API}/register`, form)


    .then((res)=>{

        alert("Registration Successful")

        navigate("/login")

    })

    .catch((err)=>{

        console.log(err)

        alert(err.response?.data?.message || "Registration Failed")

    })

}

return(

<section className="create-post-section">

<h1>Signup</h1>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Enter Name"
required
onChange={handleChange}
/>

<input
type="email"
name="email"
placeholder="Enter Email"
required
onChange={handleChange}
/>

<input
type="password"
name="password"
placeholder="Enter Password"
required
onChange={handleChange}
/>

<button>

Signup

</button>

<p>

Already have an account?

<Link to="/login">

Login

</Link>

</p>

</form>

</section>

)

}

export default Signup;