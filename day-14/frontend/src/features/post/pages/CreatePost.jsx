import React, { useRef, useState } from "react";
import "../../auth/style/form.scss";
import "../style/createPost.scss"
import { Link, useNavigate } from "react-router";
import { usePost } from "../hooks/usePost";

const CreatePost = () => {

    const [caption, setCaption] = useState("")
    const postImageInputFeildRef = useRef(null)
    const navigate = useNavigate();

    const {loading, handleCreatePost} = usePost()
    
  const handling = async (e) => {
    e.preventDefault();

    const file = postImageInputFeildRef.current.files[0]

    await handleCreatePost(caption, file)
    navigate("/")

  };

  if(loading){
    return (
        <main><h1>Loading...</h1></main>
    )
  }

  return (
    <>
      <main>
        <div className="form-container">
          <h1>Create Post</h1>
          <form onSubmit={handling}>
            <label className="label-image" htmlFor="postImage">Select Image</label>
            <input
            
            ref={postImageInputFeildRef}
            hidden
              type="file"
              name="postImage"
              id="postImage"
            />
            <input
            onChange={(e)=>{setCaption(e.target.value)}}
              type="text"
              name="caption"
              id="caption"
              placeholder="Enter Caption"
            />
            <button className="button primary-button">Create Post</button>
          </form>
        </div>
      </main>
    </>
  );
};

export default CreatePost;