"use client"
import React, { useState } from "react"
import axios from "axios";
import toast from "react-hot-toast";
export default function ForgetPassword(){
    const[mail,setmail] = useState("");
    const[sent,setsent] = useState(false);
    const sendforgetmail = async()=>{
        try {
            if(mail.length>0){
                setsent(prev=>!prev)
                await axios.post("/api/users/forgetpassword",{email:mail});
            }
        } catch (error:any) {
            toast.error(error.message);
        }
    }
    return(
        <div className="h-lvh flex justify-center items-center">
           <div className="m-2 bg-zinc-800 p-2 rounded-2xl">
             <input type="text" className="p-2 m-2 tracking-wider bg-zinc-500 rounded-2xl"value={mail} placeholder="Enter Email" onChange={(e)=>setmail(e.target.value)} />
             <button className="p-2 m-2 rounded-xl tracking-wider bg-green-500 cursor-pointer hover:bg-green-300" disabled={sent}  onClick={sendforgetmail}>{sent?"Email Sent":"Send"}</button>
           </div>
        </div>
    )
}