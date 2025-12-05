"use client";
import Link from "next/link";
import axios from "axios"
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";


export default function SignupPage(){
    const router = useRouter();
    const [user,setuser] = React.useState({
        email:"",
        username:"",
        password:""
    })
    const [buttondisable,setbuttondisable] = useState(false);
    useEffect(()=>{
        if(user.email.length>0 && user.password.length>0 && user.username.length>0){
            setbuttondisable(false);
        }
        else setbuttondisable(true);
    },[user])
    const onSignup =async ()=>{
        try {
            const response = await axios.post("/api/users/signup",user);
            router.push("/login")
        } catch (error:any) {
            toast.error(error.message)
        }
    }

    return(
        <div className="flex h-lvh justify-center items-center">
            <div className="flex flex-col bg-white/10 rounded-2xl border-white/20 p-4 ">
    
                <h1 className="font-bold text-center tracking-wider text-2xl mb-2">Signup</h1>
                <label htmlFor="username" className=" mt-4 ml-2 tracking-wider">Username</label>
                <input type="text" placeholder="Username"
                id="username" value={user.username} onChange={(e)=>setuser({...user,username:e.target.value})}
                className="p-2 bg-zinc-600 border-zinc-200 rounded-xl text-black tracking-wider"/>
                <label htmlFor="email" className=" mt-4 ml-2 tracking-wider">Email</label>
                <input type="text" placeholder="Email"
                id="email" value={user.email} onChange={(e)=>setuser({...user,email:e.target.value})}
                className="p-2 bg-zinc-600 border-zinc-200 rounded-xl text-black tracking-wider"/>
                <label htmlFor="password" className=" mt-4 ml-2 tracking-wider">Password</label>
                <input type="password" placeholder="Password"
                id="password" value={user.password} onChange={(e)=>setuser({...user,password:e.target.value})}
                className="p-2 bg-zinc-600 border-zinc-200 rounded-xl text-black tracking-wider"/>
                <button className="w-full p-2 rounded-xl bg-blue-400 hover:bg-blue-600 cursor-pointer tracking-wider mt-8 " onClick={onSignup}>{buttondisable?"No SignUp":"Signup"}</button>
                <Link href="/login" className="tracking-wider text-xs text-center mt-2 hover:text-blue-400">Visit Login Page</Link>
            </div>
        </div>
    )
}