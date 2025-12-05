import { NextRequest,NextResponse } from "next/server";
import User from "@/src/models/userModel";
import { tokenData } from "@/src/helpers/tokenData";
import {connect} from "@/src/dbConfig/dbConfig"

connect()

export async function GET(request:NextRequest) {
    try {
       const userId = await tokenData(request); 
       const user = await User.findOne({_id:userId}).select("-password")
       return NextResponse.json({message:"User found ",data:user})
    } catch (error) {
        return NextResponse.json({error:"User Notty found"},{status:404})
    }
}