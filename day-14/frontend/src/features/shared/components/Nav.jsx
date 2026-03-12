import React from 'react'
import "../nav.scss"
import { Link } from 'react-router'

const Nav = () => {
  return (
    <>
    
    <nav>
        <div className='logo'><h3>Insta</h3></div>
        <div className='create'><Link to={"/create-post"} className='button primary-button'>Create Post</Link></div>        
    </nav>
    
    </>
  )
}

export default Nav