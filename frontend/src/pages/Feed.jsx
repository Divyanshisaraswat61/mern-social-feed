import API from "../config";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { FaHeart, FaRegHeart } from "react-icons/fa";

const Feed = () => {

  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});

  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const userId = token ? jwtDecode(token).id : null;


  useEffect(() => {

    if (!token) {
      navigate("/login");
      return;
    }

    fetchPosts();

  }, []);



  const fetchPosts = () => {

    axios
      .get(`${API}/posts`)
      .then((res) => setPosts(res.data.posts))
      .catch((err) => console.log(err));

  };



  // ================= LIKE =================

  const handleLike = async (id) => {

    try {

      const res = await axios.put(
        `${API}/posts/like/${id}`,
        {},
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );


      setPosts((prevPosts)=>

        prevPosts.map((post)=>

          post._id === id
          ? res.data
          : post

        )

      );


    } catch(err){

      console.log(err);

    }

  };



  // ================= ADD COMMENT =================

  const addComment = async(postId)=>{

    try{


      const res = await axios.post(

        `${API}/posts/comment/${postId}`,

        {
          text: commentText[postId]
        },

        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }

      );



      setPosts((prevPosts)=>

        prevPosts.map((post)=>

          post._id === postId
          ? res.data
          : post

        )

      );



      setCommentText((prev)=>({

        ...prev,

        [postId]:""

      }));


    }
    catch(err){

      console.log(err);

    }

  };





  // ================= DELETE =================

  const handleDelete = async (id) => {

    try {

      await axios.delete(`${API}/posts/${id}`, {
        headers:{
          Authorization:`Bearer ${token}`
        }
      });


      setPosts((prevPosts)=>

        prevPosts.filter(
          (post)=>post._id !== id
        )

      );


      alert("Post Deleted Successfully");


    } catch(err){

      console.log(err);

      alert(
        err.response?.data?.message || 
        "Delete Failed"
      );

    }

  };





  // ================= LOGOUT =================

  const handleLogout = () => {

    localStorage.removeItem("token");
    navigate("/login");

  };





return (

<section className="feed-section">


<header className="feed-header">

<h1>PostFeed</h1>


<div style={{display:"flex",gap:"10px"}}>


<button onClick={()=>navigate("/create-post")}>
Create Post
</button>


<button onClick={handleLogout}>
Logout
</button>


</div>


</header>





<div className="feed-container">


{
posts.length > 0 ? (

posts.map((post)=>{


const isLiked = post.likes?.some(
(id)=>id.toString() === userId
);



return (


<div key={post._id} className="post-card">


<img
src={post.image}
alt={post.caption}
/>



<div className="post-content">


<h4>
Posted By : {post.user?.name || "Unknown User"}
</h4>


<small>
{post.user?.email}
</small>


<p style={{marginTop:"10px"}}>
{post.caption}
</p>





{/* LIKE */}

<div
style={{
display:"flex",
alignItems:"center",
gap:"10px",
marginTop:"12px"
}}
>


<button
onClick={()=>handleLike(post._id)}
style={{
background:"transparent",
border:"none",
cursor:"pointer"
}}
>


{
isLiked ?

<FaHeart size={24} color="red"/>

:

<FaRegHeart size={24} color="#555"/>

}


</button>


<span>
{post.likes?.length || 0}
</span>


</div>





{/* COMMENTS */}

{/* COMMENTS */}

<div
style={{
marginTop:"20px",
borderTop:"1px solid #ddd",
paddingTop:"15px"
}}
>


<h4
style={{
marginBottom:"12px"
}}
>
Comments
</h4>



{
post.comments?.map((comment)=>(

<div
key={comment._id}
style={{
background:"#f8fafc",
padding:"10px",
borderRadius:"10px",
marginBottom:"10px",
border:"1px solid #e5e7eb"
}}
>


<b
style={{
fontSize:"14px",
color:"#2563eb"
}}
>
{comment.user?.name}
</b>


<p
style={{
margin:"5px 0 0",
fontSize:"14px",
color:"#333"
}}
>
{comment.text}
</p>


</div>


))

}




<div
style={{
display:"flex",
gap:"10px",
marginTop:"15px"
}}
>


<input

type="text"

placeholder="Write a comment..."

value={
commentText[post._id] || ""
}


onChange={(e)=>

setCommentText({

...commentText,

[post._id]:e.target.value

})

}


style={{
flex:"1",
padding:"10px",
border:"1px solid #ccc",
borderRadius:"8px",
outline:"none"
}}

/>



<button

onClick={()=>addComment(post._id)}

style={{
background:"#2563eb",
color:"white",
border:"none",
padding:"10px 18px",
borderRadius:"8px",
cursor:"pointer",
fontWeight:"600"
}}

>
Comment
</button>



</div>



</div>






{/* EDIT DELETE */}

{
post.user?._id === userId && (


<div
style={{
display:"flex",
gap:"10px",
marginTop:"15px"
}}
>


<button
onClick={() =>
navigate(`/edit-post/${post._id}`)
}
style={{
background:"#16a34a",
color:"white",
border:"none",
padding:"8px 18px",
borderRadius:"8px",
cursor:"pointer",
fontWeight:"600"
}}
>
Edit
</button>



<button
onClick={() =>
handleDelete(post._id)
}
style={{
background:"#dc2626",
color:"white",
border:"none",
padding:"8px 18px",
borderRadius:"8px",
cursor:"pointer",
fontWeight:"600"
}}
>
Delete
</button>


</div>


)

}



</div>


</div>


);


})


)

:

<h2>No Posts Available</h2>


}



</div>


</section>


);


};


export default Feed;