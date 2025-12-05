import { NextRequest,NextResponse } from "next/server";
import {connect} from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel";
import bcrypt from "bcryptjs";
connect();

export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json()
        const {password,token} = reqBody
        const user = await User.findOne({forgetPasswordToken:token,forgetPasswordTokenExpiry:{$gt:Date.now()}})
        if(!user) return NextResponse.json({error:"User Not found"},{status:200})
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);
        user.forgetPasswordToken=undefined
        user.forgetPasswordTokenExpiry=undefined
        user.password = hashedPassword
        await user.save()
        return NextResponse.json({message:"Password changed",success:true})
    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500});
    }
}