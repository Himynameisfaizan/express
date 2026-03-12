import { useContext, useEffect } from "react";
import { createPost, getFeed } from "../services/post.api";
import { PostContext } from "../post.context";

export const usePost = () => {
  const { post, setPost, feed, setFeed, loading, setLoading } = useContext(PostContext);

  const feedHandler = async () => {
    setLoading(true);
    const response = await getFeed();
    setFeed(response.post);
    setLoading(false);
  };

  const handleCreatePost = async (caption, imgUrl) =>{
    setLoading(true)
    const response = await createPost(caption, imgUrl);
    setFeed([response.post, ...feed])
    setLoading(false)
  }

  useEffect(()=>{
    feedHandler()
  },[])

  return {
    post, loading, feedHandler, feed, handleCreatePost
  }
};
