import API from "../config";
import React from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {

const navigate = useNavigate()

const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    //login ke baad jo token save hua tha use localStorage se nikal rhe h

    const token = localStorage.getItem("token")

  axios.post(
    `${API}/create-post`,
    formData,
    {
        headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`
        }
    }
)
    .then((res) => {

        navigate("/feed")

    })
    .catch((err) => {

        console.log(err)

        if(err.response?.status===401){

            alert("Please Login First")

            navigate("/login")

        }

        else{

            alert("Error creating post")

        }

    })
}


return (
<section className='create-post-section'>

<h1>Create Post</h1>

<form onSubmit={handleSubmit}>

    <input
      type="file"
      name="image"
      accept="image/*"
      required
    />

    <input
      type="text"
      name="caption"
      placeholder="Enter caption"
      required
    />

    <button type="submit">
      Submit
    </button>

</form>

</section>
)

}

export default CreatePost