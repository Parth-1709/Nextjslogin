"use client"
import Link from "next/link"

export default function Confirm(){
    return(
        <div className="flex justify-center items-center h-lvh">
           <div className="m-2 p-2 gap-5">
             <h1 className="text-xl font-bold tracking-wider font-mono text-center">Password Changed Successfully</h1>
            <Link href="/login" className="text-center text-xs tracking-wider hover:text-blue-400 cursor-pointer">Go to Login Page</Link>
           </div>
        </div>
    )
}