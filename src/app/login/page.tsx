"use client";
import Link from "next/link";
import axios from "axios"
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { sendEmail } from "@/src/helpers/mailer";

export default function LoginPage(){
    const router = useRouter()
    const [loginbuttondisable,setloginbuttondisable] = useState(false);
    const [user,setuser] = React.useState({
        email:"",
        password:""
    })
    useEffect(()=>{
        if(user.email.length>0 && user.email.length>0) setloginbuttondisable(false);
        else setloginbuttondisable(true);
    },[user])
    const onLogin = async ()=>{
        try {
            const response = await axios.post("/api/users/login",user);
            toast.success("Login successful");
            router.push("/profile")
        } catch (error:any) {
            toast.error(error.message)
        }
    }
    return(
        <div className="flex h-lvh justify-center items-center">
            <div className="flex flex-col bg-white/10 rounded-2xl border-white/20 p-4 ">
    
                <h1 className="font-bold text-center tracking-wider text-2xl mb-2">Login</h1>
                <label htmlFor="email" className=" mt-4 ml-2 tracking-wider">Email</label>
                <input type="text" placeholder="Email"
                id="email" value={user.email} onChange={(e)=>setuser({...user,email:e.target.value})}
                className="p-2 bg-zinc-600 border-zinc-200 rounded-xl text-black tracking-wider"/>
                <label htmlFor="password" className=" mt-4 ml-2 tracking-wider">Password</label>
                <input type="text" placeholder="Password"
                id="password" value={user.password} onChange={(e)=>setuser({...user,password:e.target.value})}
                className="p-2 bg-zinc-600 border-zinc-200 rounded-xl text-black tracking-wider"/>
                <button className="w-full p-2 rounded-xl bg-blue-400 hover:bg-blue-600 cursor-pointer tracking-wider mt-8 " onClick={onLogin}>{loginbuttondisable?"No Login":"Login"}</button>
                <Link className="text-xs mt-2 tracking-wider text-center hover:text-blue-500 cursor-pointer" href="/forgetpassword" >Forget Password</Link>
                <Link href="/signup" className="tracking-wider text-xs text-center mt-2 hover:text-blue-400">Visit Signup Page</Link>
            </div>
        </div>
    )
}