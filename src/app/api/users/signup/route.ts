import {connect} from "@/src/dbConfig/dbConfig"
import User from "@/src/models/userModel.js"
import bcrypt from "bcryptjs"
import { error } from "console"
import { NextRequest,NextResponse } from "next/server"
import { sendEmail } from "@/src/helpers/mailer"

connect()

export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json()
        const {email,username,password} = reqBody

        console.log(reqBody)

        const user = await User.findOne({email})
        if(user){
            return NextResponse.json({error:"user already exists"},{status:400})
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt)
        const newUser = new User({
            email,
            username,
            password:hashedPassword,
        })

        const savedUser = await newUser.save()
        console.log(savedUser)
        await sendEmail({email,emailType:"VERIFY",userId:savedUser._id})
        return NextResponse.json({message:"User Created Successfully",success:true})

    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:409})
    }
}