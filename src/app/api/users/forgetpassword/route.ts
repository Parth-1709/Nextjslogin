import { NextRequest,NextResponse } from "next/server";
import {connect} from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel";
import { error } from "console";
import { sendEmail } from "@/src/helpers/mailer";

connect();

export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json()
        const {email} = reqBody
        const user = await User.findOne({email});
        if(!user) return NextResponse.json({error:"User does not exist"},{status:200})
        await sendEmail({email,emailType:"RESET",userId:user._id})
        return NextResponse.json({message:"Mail Sent Successfully",success:true})
    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500})
    }
}