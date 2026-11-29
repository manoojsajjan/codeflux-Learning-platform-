import React, { createContext, useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-hot-toast';
import DsaData from './data/DSAData.json'
import pythonData from './data/pythonData.json'
import cData from './data/CData.json'
import rData from './data/RData.json'
import javaData from './data/JavaData.json'
import jsData from './data/JavaScriptData.json'
import dartData from './data/DartData.json'
import javaScriptData from './data/JavaScriptData.json'
import Cookies from 'js-cookie'
const UserContext = createContext();

export const UserContextProvider = ({ children }) => {

  const [isAuth, setAuth] = useState(false);
  const [userLearnDetails, setUserLearnDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestionDsa, setQuerentQuestionDsa] = useState(null);
  const [users, setUsers] = useState([])
  const [practiceQues, setPracticeQues] = useState(null);
  const [practiceLang, setPracticeLang] = useState("");
  const [index, setIndex] = useState(0);
  const [myProfile,setMyProfile]=useState(null)
  const [isAdmin,setIsAdmin]=useState(false);
  const [isError,setIsError]=useState(false);
  const [isVerify,setIsVerify]=useState(false);
  const [isOtp,setIsOtp]=useState(false);

  const gettingAllData = async () => {
    setLoading(true)
    try {
      const data = await axios.post(
        "https://https-github-com-manoojsajjan.onrender.com/gettingUserProf",
        {},
        {
          headers: {
            token: Cookies.get("token"),
          },
        }
      )
      console.log(data)
      await setUserLearnDetails(data.data.data[0]);
      await setMyProfile(data.data.myProfile[0])
      const jsonDAta = await JSON.stringify(data.data.data[0])
      localStorage.setItem("userDetails", jsonDAta)
      setLoading(false)
      setIsAdmin(data.data.myProfile[0].user==="Admin" ? true : false)
      setAuth(true)
    } catch (err) {
      console.log(err)
      setAuth(false)
      setLoading(false)
      if(err.status==402){
      setIsError(true);
      }
    }
  }

  useEffect(() => {
    gettingAllData()
  }, [])


  const fetchingUserDetails = async () => {
    setLoading(true);
    try {
      const resp = await axios.get("https://https-github-com-manoojsajjan.onrender.com/leaderboard", {
        headers: {
          token: Cookies.get("token"),
        }
      })
      setUsers(resp.data)
      setLoading(false)
    } catch (err) {
      console.log(err);
      setLoading(false)
    }
  }
  useEffect(() => {
    fetchingUserDetails()
  }, [])

  const handleLogout = (navigate) => {
    localStorage.removeItem("token")
    setAuth(false)
    setIsAdmin(false)
    navigate("/")
  }

  const loginUser = async (e, username, password, history2) => {
    e.preventDefault();

    const res = await fetch('https://https-github-com-manoojsajjan.onrender.com/login', {
      method: 'POST',
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username,
        password
      })
    });

    const data = await res.json();
    console.log("loginData",data);

    if (res.status === 400 || !data) {
      toast.error('Please Enter Valid Inputs');
    }
    else if (res.status === 401) {
      toast.error("First Register Yourself");
    }
    else if (res.status === 402) {
      toast.error("Wrong Password.");
    }
    else if (res.status === 403) {
      toast.error("Please Fill The Details");
    }
     else if (res.status === 404) {
      toast.error("Please Fill The Details");
    }
    else {
      Cookies.set("token",data.token,{expires:2}) 
      toast.success("Login Successfully");
      setAuth(true)
      setIsAdmin(data.user);
      history2("/")
    }
  }

  const UpdateUserLearnDetails = async (e, language) => {
    let data = localStorage.getItem("userDetails");
    data = JSON.parse(data);

    try {
      const resp = await axios.post(
        "https://https-github-com-manoojsajjan.onrender.com/updateUser",
        data,   
        {
          headers: {
            token:Cookies.get("token"),
            "Content-Type": "application/json"
          }
        }
      );

      console.log(resp);
    } catch (err) {
      console.log(err);
    }
  };

  const updateDsaUserData = async (id) => {
    try {
        await axios.post(
          "https://https-github-com-manoojsajjan.onrender.com/solve-problem",
          {questionId:id},
          {
            headers: {
              token: Cookies.get("token")
            }
          }
        );

      } catch (err) {
      console.log(err);
    }
  }

  const handleDSaQues=async(id)=>{
    setLoading(true)
    try{
      setQuerentQuestionDsa(DsaData[id-1]) 
      setLoading(false)
    }catch(err){
      console.log(err);
      setLoading(false)
    }
  }

  const questionPract=async(id,lang)=>{
   setLoading(true);
   try{
      if(lang==="python"){
      setPracticeQues(pythonData.topics[id])     
      }
      else if(lang==="javaScript"){
        setPracticeQues(jsData.topics[id])
      }else if(lang==="r"){
        setPracticeQues(rData.topics[id]);
      }else if(lang==="java"){
        setPracticeQues(javaData.topics[id])
      }else if(lang==="c"){
        setPracticeQues(cData.topics[id])
      }else if(lang==="dart"){
        setPracticeQues(dartData.topics[id])
      }else if(lang==="javascript"){
        setPracticeQues(javaScriptData.topics[id])
      }else{
        setPracticeQues([])
      }
      setLoading(false)
    }
    catch(err){
      console.log(err);
      setLoading(false)
   }
  }

  const resetingPassword=async(email,navigate)=>{
    try{
         const resp=await axios.post("https://https-github-com-manoojsajjan.onrender.com/forget-passw",{email:email})
         console.log(resp);
         Cookies.set("otpToken",resp.data.activationToken)
         alert(resp.data.message);
         setIsOtp(true);
    }catch(err){
      console.log(err);
    }
  }
  const verifyingOtp=async(otp)=>{
    try{
      const resp=await axios.post("https://https-github-com-manoojsajjan.onrender.com/verify",{otp:otp},{
        headers:{
          activationToken:Cookies.get("otpToken")
        }
      });
      alert(resp.data.msg)
      setIsVerify(true);
      console.log(Cookies.get("otpToken"))
    }catch(err){
      console.log(err);
    }
  }

  const ChangingPassword=async(newPassword,navigate)=>{
    try{
        const resp=await axios.post("https://https-github-com-manoojsajjan.onrender.com/change-pass",{newPassword},{
          headers:{token:Cookies.get("token")},
        })
        console.log(resp);
        alert(resp.data.msg);
        navigate("/login");
    }catch(err){
      console.log(err);
    }
  }

  return (
    <UserContext.Provider value={{ChangingPassword,verifyingOtp,isOtp,isVerify,resetingPassword,isError,questionPract,handleDSaQues,currentQuestionDsa,setQuerentQuestionDsa, updateDsaUserData,UpdateUserLearnDetails, gettingAllData, setIndex, index, loading, practiceLang, setPracticeLang, userLearnDetails, users, isAuth, handleLogout, loginUser, practiceQues, setPracticeQues,myProfile,isAdmin,setIsAdmin }}>
      {children}
    </UserContext.Provider>
  )
}

export default UserContext
