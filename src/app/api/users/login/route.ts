import {connect} from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel.js"
import bcrypt from "bcryptjs"
import { error } from "console"
import { NextRequest,NextResponse } from "next/server"
import jwt from "jsonwebtoken"

export async function POST(request:NextRequest) {
    try {
        const reqBody = await request.json();
        const {email,password} = reqBody
        const user = await User.findOne({email})
        if(!user) return NextResponse.json({error:"User does not exist"},{status:404})
        const validPassword = await bcrypt.compare(password,user.password)
        if(!validPassword) return NextResponse.json({error:"Password incorrect"},{status:404})
        const tokendata = {
            id:user._id, 
            username:user.username,
            email:user.email  
        }
        const token =await jwt.sign(tokendata,process.env.TOKEN_SECRET!,{expiresIn:"1d"})
        const res = NextResponse.json({
            message:"Login Successful",
            success:true
        })
        res.cookies.set("token",token,{httpOnly:true})
        return res;
    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:404});
    }
}