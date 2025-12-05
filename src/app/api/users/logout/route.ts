import { NextResponse,NextRequest } from "next/server";

export async function GET(){
    try {
        const response = NextResponse.json({message:"Logout Successful"},{status:200})
        response.cookies.set("token","",{httpOnly:true,expires:new Date(0)})
        return response
    } catch (error) {
        NextResponse.json({error:"Logoout failed"},{status:404})
    }
}