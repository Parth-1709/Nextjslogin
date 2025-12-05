"use client"
import axios from "axios"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast";
import React from "react";
import { useState } from "react";

export default function ProfilePage(){
    const [isActive , setisActive] = useState(false);
    const [userData , setuserData] = useState({
        id:"",
        name:""
        })

    const router = useRouter();
    const logout = async ()=>{
        try {
            const res = await axios.get("/api/users/logout")
            router.push("/login")
        } catch (error:any) {
            toast.error(error.message);
        }
    }
    const getdetails = async()=>{
        try {
            
            const res = await axios.get("/api/users/me")
            const {_id,username} =await res.data.data

            setuserData({
                id:_id,
                name:username
            })
            setisActive((prev)=>!prev)
        } catch (error:any) {
            toast.error("user not found");
        }
    }
    return(
        <div className="flex flex-col h-lvh items-center justify-center">
            <h1 className="tracking-wider font-bold font-sans text-4xl">Profile Page</h1>
            <button className="rounded-2xl p-4 mt-4 bg-red-500 hover:bg-red-700 cursor-pointer" onClick={logout}>Logout</button>
            <button className="mt-4 rounded-xl p-4 bg-green-600 cursor-pointer" onClick={getdetails}>{isActive?"Details Seen":"Get User Details"}</button>
            <div className={`${isActive?"":"hidden"} p-4 mt-4 bg-white/10 rounded-xl flex flex-col gap-5 text-xl tracking-wider font-bold font-sans`}>
                User Details
                <h1 >Name : {userData.name}</h1>
                <h1>Id : {userData.id}</h1>
            </div>
        </div>
    )
}