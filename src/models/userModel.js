import mongoose from "mongoose"
import { type } from "os"

const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:[true,"Please provide an username"],
        unique:true,
    },
    email:{
        type:String,
        required:[true,"Please provide an email"],
        unique:true,
    },
    password:{
        type:String,
        required:[true,"Please provide a password"],
    },
    isVerified:{
        type:Boolean,
        default:false,
    },
    forgetPasswordToken:String,
    forgetPasswordTokenExpiry:Date,
    VerifyToken:String,
    VerifyTokenExpiry:Date,
})

const User = mongoose.models.users || mongoose.model("users",userSchema)

export default User