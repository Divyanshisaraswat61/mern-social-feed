import API from "../config";
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: ""
    });


    // Input field ki value update karne ke liye
    const handleChange = (e) => {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    };


    // Login API call
    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(`${API}/login`, form);


            // Token browser me save
            localStorage.setItem("token", res.data.token);


            alert("Login Successful");


            navigate("/feed");


        } catch (err) {

            console.log(err);

            alert(
                err.response?.data?.message || "Login Failed"
            );

        }

    };


    return (

        <section className="create-post-section">

            <h1>Login</h1>


            <form onSubmit={handleSubmit}>


                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    value={form.email}
                    required
                    onChange={handleChange}
                />


                <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={form.password}
                    required
                    onChange={handleChange}
                />


                <button type="submit">
                    Login
                </button>


                <p>

                    Don't have an account?

                    <Link to="/signup">
                        Signup
                    </Link>

                </p>


            </form>


        </section>

    );

};


export default Login;