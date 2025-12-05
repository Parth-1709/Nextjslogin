"use client"

import axios from "axios";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import Router from "next/navigation";
import toast from "react-hot-toast";

export default function verifyEmailPage(){
    const [token,settoken] = useState("")
    const [verified,setverified] = useState(false)
    const [error,seterror] = useState(false)

    const verifyemail = async()=>{
        try {
            const res = await axios.post("/api/users/verifyemail",{token})
            setverified(true)
        } catch (error:any) {
            seterror(true)
            return toast.error(error.message)
        }
    }
    useEffect(()=>{
        const urlToken = window.location.search.split("=")[1];
        settoken(urlToken || "");
    },[])

    useEffect(()=>{
        if(token.length>0){
            verifyemail();
        }
    },[token])

    return(
        <div className="h-lvh flex flex-col gap-10 justify-center items-center">
            <h1 className="text-4xl tracking-wider font-extrabold font-sans">Verify Email</h1>
            <h2 className="text-2xl tracking-wider font-bold">{token?`${token}`:"No token"}</h2>

            {verified && (
                <div className="flex flex-col items-center gap-2">
                    <h2 className="tracking-wider"> Email Verified</h2>
                    <Link href="/login" className="text-blue-500 text-md underline">Login</Link>
                </div>
            )}

            {error && (
                <div>
                    <h2 className="tracking-wider text-red-600">Error</h2>
                </div>
            )}
        </div>
    )
}