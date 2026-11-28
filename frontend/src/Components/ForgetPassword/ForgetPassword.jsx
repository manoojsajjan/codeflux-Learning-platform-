import React, { useState,useContext } from "react";
import "./ForgetPassword.css";
import UserContext from "../Context";
import {useNavigate} from 'react-router-dom'

function ForgotPassword() {
  const {resetingPassword,isVerify,isOtp,verifyingOtp,ChangingPassword}=useContext(UserContext)
  const navigate=useNavigate()
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [password,setPassword]=useState("");
  const [confirmPassword,setConfirmPassword]=useState("");
  const [otp,setOtp]=useState("");

  const handleSubmit = (e) => {
    if (!email) {
      setMessage("Please enter your email");
      return;
    }
    setMessage("Password out is sent to your email 📩  Please Enter oup!");
    resetingPassword(email,navigate)
  };
  const verifyOtp=()=>{
       verifyingOtp(otp);
  }
  const handlePasswordChange=(e)=>{
    e.preventDefault();
    if(confirmPassword!==password){
      alert("Please Enter Same Password");
      return
    }
    ChangingPassword(password,navigate)
  }
  return (
    <div className="forgot-container">
      {
      isVerify ? (
        <div className="forgot-container">
           {/* <p>Enter New Password</p> */}
           <form onSubmit={handlePasswordChange}>
             <label>Enter New Password</label>
             <input onChange={(e)=>setPassword(e.target.value)} type="password"/>
             <label>Confirm Password</label>
             <input onChange={(e)=>setConfirmPassword(e.target.value)} type="password"/>
             <button type="submit">Change Password</button>
           </form>
        </div>
      ):(
      <div className="forgot-box">
        <h2>Forgot Password</h2>
        <p>Enter your email to receive reset link</p>

        {/* <form onSubmit={handleSubmit}> */}
          <input
            type="email"
            disabled={isOtp===false ? false : true}
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {
          isOtp ? (
            <div>
              <input type="text" onChange={(e)=>setOtp(e.target.value)} value={otp} placeholder="Enter Otp Here"/>
              <button onClick={verifyOtp} type="submit">Verify Your Otp</button>
            </div>
          ):(
          <button type="submit" onClick={handleSubmit}>Send Reset Link</button>
          )
          }
        {/* </form> */}

        {/* {message && <p className="message">{message}</p>} */}
      </div>
      )
      }
    </div>
  );
}

export default ForgotPassword;