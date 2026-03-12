import React, { useEffect } from 'react'
import "../style/feed.scss"
import { usePost } from '../hooks/usePost'
import Nav from '../../shared/components/Nav'



const Feed = () => {

    const {feed, loading, feedHandler} = usePost()

    useEffect(()=>{
       feedHandler() 
    },[]) 

    if(loading || !feed){
        return (
            <main><h1>Loading...</h1></main>
        )
    }
    

  return (
    <>
    <Nav />
       <div className='main'>
        {feed.map((post, idx)=>{
            return (
             <div className='post-container' key={idx}>
            <div className='profile-image'>
                <img src={post.user.profileImage} alt="" />
                <h2>{post.user.username}</h2>
            </div>
            <div className='post-image'>
                <img src={post.imgUrl} alt="" />
            </div>
            <div className='icons'>
                <div className='like-share'>
                    <i className="ri-poker-hearts-line"></i>
                    <i className="ri-chat-3-line"></i>
                    <i className="ri-send-ins-line"></i>
                </div>
               <div className='save'>
                    <i className="ri-bookmark-line"></i>
               </div>
            </div>
            <div className='caption'>
                <h3>{post.caption}</h3>
            </div>
        </div>
            )
        })}
       </div>
    
    </>
  )
}

export default Feed