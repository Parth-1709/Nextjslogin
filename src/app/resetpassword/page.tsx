"use client"
import { useEffect, useState } from "react"
import React from "react"
import Router, { useParams, useRouter, useSearchParams } from "next/navigation"
import axios from "axios"
import toast from "react-hot-toast"

export default function PasswordReset(){
    const [npass,setnpass] = useState("");
    const [cpass,setcpass] = useState("");
    const [err,seterr] = useState(false);
    const [ntoken,settoken] = useState("");
    useEffect(()=>{
        const query = new URLSearchParams(window.location.search);
        const t = query.get("token");
        if (t) settoken(t);
    },[])
    const router = useRouter();
    const change = async()=>{
        try {
            if(npass.length===0) return;
            if(npass!=cpass){
                seterr(prev=>!prev)
                setcpass("");
            }
            if(!ntoken) toast.error("Token not generated")
            else{
                const res = await axios.post("/api/users/resetpassword",{password:npass,token:ntoken})
                toast.success("Password changed successfully")
                router.push("/confirmationpage")
            }
        } catch (error:any) {
            return toast.error(error.message);
        }
    }
    return(
        <div className="h-lvh flex justify-center items-center">
            <div className="bg-zinc-700 m-2 p-4 rounded-2xl flex-col flex">
                <h1 className="tracking wider text-xl font-sans font-bold text-center">Enter New Password</h1>
                <input type="password" className="bg-zinc-800 p-2 m-2 tracking-wider rounded-xl " value={npass} onChange={(e)=>setnpass(e.target.value)} />
                <h1 className="tracking wider text-xl font-sans font-bold text-center">Confirm New Password</h1>
                <input type="password" className="bg-zinc-800 p-2 m-2 tracking-wider rounded-xl" value={cpass} onChange={(e)=>setcpass(e.target.value)} />
                <button className="bg-black p-2 m-2 rounded-2xl tracking-wider cursor-pointer hover:bg-black/50" onClick={change}>Change Password</button>
                <h1 className={`${err?"text-red-500 tracking-wider":"hidden"}`}>{err?"Both passwords are different":""}</h1>
            </div>
        </div>
    )
}