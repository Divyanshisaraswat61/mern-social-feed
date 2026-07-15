import React from 'react'
import axios from "axios"
import { useNavigate } from 'react-router-dom'
const CreatePost = () => {

const navigate = useNavigate()

const handleSubmit=async(e)=>{  
    // isse form submit krne pr pura page refresh nhi hoga 
    e.preventDefault()
    const formData=new FormData(e.target)
    axios.post("http://localhost:3000/create-post",formData)
    .then((res)=>{
      navigate("/feed")
    })
    .catch((err)=>{
        console.log(err)
        alert("Error creating post")
    })
}


  return (
   <section className='create-post-section'>
    <h1>create post</h1>

<form onSubmit={handleSubmit} action="">
    <input type="file" name="image" accept='image/*' /> 
     {/* //only image hi file form me accept hogi or required h  */}
    <input type="text" name="caption" id="" placeholder='Enter caption'  required/>
    <button type='submit'>Submit</button>
    


</form>


   </section>
  )
}

export default CreatePost
