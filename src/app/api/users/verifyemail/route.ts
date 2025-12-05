import {connect} from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel" 
import { error } from "console"
import { NextRequest,NextResponse } from "next/server"
import { sendEmail } from "@/src/helpers/mailer"
connect()

export async function POST(request:NextRequest){
    try {
        const reqBody =await request.json()
        const {token} = reqBody
        const user = await User.findOne({VerifyToken:token,VerifyTokenExpiry:{$gt:Date.now()}})
        if(!user) return NextResponse.json({error:"User not found"},{status:409})
        user.isVerified = true
        user.VerifyToken = undefined
        user.VerifyTokenExpiry = undefined
        await user.save()
        return NextResponse.json({message:"email verified",success:true})    
        
    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:404})
    }
}