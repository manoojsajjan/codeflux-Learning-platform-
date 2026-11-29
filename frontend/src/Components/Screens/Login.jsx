import React, { useContext, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import Login_svg from '../../assets/Back-to-work-pana.png';
// import blog_svg from '../../assets/blobanimation.svg';
// import { toast } from 'react-hot-toast';
// import { UsedContext } from '../App'
import UserContext from '../Context';

function Login() {

  const {loginUser}=useContext(UserContext)
  const history2 = useNavigate();

  // const width2 = window.outerWidth;

  const [username, setUsername] = useState('');
  const [password, setpassword] = useState('');

  return (
    <>
      return (
      <div className="login-page">
        <div className="login-card">

          <div className="login-left">
            <img src={Login_svg} alt="login" />
            <h2>Welcome Back 👋</h2>
            <p>Login to continue your coding journey</p>
          </div>

          <div className="login-right">

            <h1 className="login-title">Login</h1>

            <form className="login-form" method="POST">

              <div className="input-group">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <label>Username</label>
              </div>

              <div className="input-group">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setpassword(e.target.value)}
                />
                <label>Password</label>
              </div>

              <button className="login-btn" onClick={(e)=>loginUser(e,username,password,history2)}>
                Login
              </button>

              <p className="register-text">
                Don't know password
                <NavLink to="/forget-pass">Forget Password</NavLink>
              </p>
              <p className="register-text">
                Don’t have an account?
                <NavLink to="/register"> Create Account</NavLink>
              </p>
            </form>
          </div>

        </div>
      </div>
      )

    </>
  )
}

export default Login