import React from 'react'
import { useState } from 'react'
const Tarnary = () => {
    
        const[isLoggedIn,setIsLoggedIn]=useState(false);
    
  return ( 
    <div>
      <h1>{(isLoggedIn)?'Login':'Logout'}</h1>
      <button className='btn-style' onClick={()=>setIsLoggedIn(!isLoggedIn)}> Toggle</button>
     
    

    </div>
  );
}

export default Tarnary
