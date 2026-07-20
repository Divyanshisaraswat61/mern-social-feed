import API from "../config";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

const EditPost = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [caption, setCaption] = useState("");
    const [image, setImage] = useState(null);

    useEffect(() => {

        axios.get(`${API}/posts`)
            .then((res) => {

                const post = res.data.posts.find((p) => p._id === id);

                if (post) {
                    setCaption(post.caption);
                }

            })
            .catch((err) => console.log(err));

    }, [id]);

    const handleSubmit = async (e) => {

        e.preventDefault();

        const formData = new FormData();

        formData.append("caption", caption);

        if (image) {
            formData.append("image", image);
        }

        try {

            await axios.put(`${API}/posts/${id}`, formData, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });

            alert("Post Updated Successfully");

            navigate("/feed");

        } catch (err) {

            console.log(err);

            alert(err.response?.data?.message || "Update Failed");

        }

    };

    return (

        <section className="create-post-section">

            <h1>Edit Post</h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImage(e.target.files[0])}
                />

                <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Enter Caption"
                    required
                />

                <button type="submit">
                    Update Post
                </button>

            </form>

        </section>

    );

};

export default EditPost;