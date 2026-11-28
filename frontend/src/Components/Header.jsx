import React, { useContext, useState } from 'react'
import headerImg from '../assets/logo.svg'
import { NavLink, useNavigate } from 'react-router-dom';
import { UsedContext } from './App'
import ThemeToggle from './HomepageScreen/ThemeChanger';
import UserContext from './Context';
import '../index.css'


function Header() {

  const navigate = useNavigate()
  const { isAuth, handleLogout,myProfile } = useContext(UserContext)
  console.log(myProfile)
  const [open, setOpen] = useState(false);

  const RenderMenu = () => {
    if (isAuth) {
      return (
        <>
          {/* <NavLink to='/login'><button className='Headerbtn Headerbtn1 btn'>Login</button></NavLink>
            <NavLink to='/register'><button className='Headerbtn Headerbtn2 btn'>Register</button></NavLink> */}
            
          <div className="ranking-container">
            <button
              className="ranking-btn"
              onClick={() => setOpen(!open)}
            >
              🏆 Ranking
            </button>
            {open && (

              <div className="ranking-dropdown">

                <p>🔥 Current Streak: {myProfile.currentStreak} Days</p>
                <p>🏆 Rank: {myProfile.rank}</p>
                <p>✅ Problems Solved: {myProfile.totalSolved}</p>

                <button
                  className="view-ranking-btn"
                  onClick={() => navigate("/leadboard")}
                >
                  View Ranking
                </button>
              </div>
            )}
          </div>
          <NavLink><button onClick={() => handleLogout(navigate)} className='Headerbtn Headerbtn2 btn'>Logout</button></NavLink>
          {/* <NavLink><button>onClick={()=>handleAdmin(navigate)} className="Headerbtn Headerbtn2 btn">Admin Login</button></NavLink> */}
          {/* <h1>Manoj sajjan</h1>
          <img src="" alt="img"/> */}
        </>
      )
    }
    else {
      return (
        <>

          <NavLink to='/login'><button className='Headerbtn Headerbtn1 btn'>Login</button></NavLink>
          <NavLink to='/register'><button className='Headerbtn Headerbtn2 btn'>Register</button></NavLink>
          {/* <NavLink to='/logout'><button className='Headerbtn Headerbtn2 btn'>Logout</button></NavLink> */}
        </>
      )
    }
  }

  return (
    <div className="headerContainer">
    { isAuth ? (     
      <div className="headerImage">
        <NavLink to="/"><img className='headerlogo' src={headerImg} alt="MainLogo" /></NavLink>
        <NavLink to="/"><button style={{marginLeft:'15px'}} className="btn">Home</button></NavLink>
        <NavLink to="/about"><button style={{marginLeft:'15px'}} className="btn">About</button></NavLink>
        <NavLink to="/learningGuid"><button style={{marginLeft:'15px'}} className="btn">Help</button></NavLink>
        <NavLink to="/contact"><button style={{marginLeft:'15px'}} className="btn">Contact</button></NavLink>
      </div>
      ):null
    }
      <div className="Headerbtngroup">
        {/* <ThemeToggle/> */}
        <RenderMenu />
      </div>

    </div>
  )
}

export default Header