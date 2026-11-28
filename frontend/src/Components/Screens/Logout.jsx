import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {UsedContext} from '../App'


function Logout() {

    const history3 = useNavigate()

    // useEffect(()=>{
    //     fetch('http://localhost:5000/logout',{
    //         method:'GET',
    //         headers:{
    //             "Content-Type":"application/json",
    //             Accept: "application/json",
    //         },
    //         credentials:"include"
    //     }).then((res)=>{
    //         dispatch({type:'USER',payload:false});
    //         history3("/login")
    //         if(!res.status === 200){
    //             const error = new Error(res.Error)
    //             throw error;
    //         }
    //     }).catch((err)=>{
    //         console.log("error in logout", err)
    //         dispatch({type:'USER',payload:false});
    //         history3("/login")
    //     })
    // })
    const logoutHandle=()=>{
        localStorage.removeItem("token")
        history3("/")
    }

  return (
    <mark><h1><button onClick={()=>logoutHandle()}>Logout</button></h1></mark>
  )
}

export default Logout