import React from 'react'
import './Navbar.css'
const Navabar = () => {
  return (
    <div className='swiggy-Navbar'>
       
       <div>
        <img className='logo-style' src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Swiggy_Logo_2024.webp/960px-Swiggy_Logo_2024.webp.png" alt="" />
        </div>
        <div  className='search'>
            <button>🔎  Search for items,restaurant or more</button>
        </div>
        <div className='pooja'>
            <h4>Swiggy Corporate</h4>
            <h4>partner with us</h4>
            <br />
            <button className='grt'>Get the App</button>
            <br />
            <button className='sign'>Sign in</button>
        </div>
    </div>
  )
}

export default Navabar
