import User from "../models/userModel";
import nodemailer from "nodemailer"
import bcrypt from "bcryptjs";

export const sendEmail = async ({email,emailType,userId}:any)=>{
    try {
        const hashedToken = await bcrypt.hash(userId.toString(),10)
        if(emailType==="VERIFY"){
            await User.findByIdAndUpdate(userId,{
            VerifyToken:hashedToken,
            VerifyTokenExpiry:Date.now()+3600000
            })
        }
        else if(emailType==="RESET"){
            await User.findByIdAndUpdate(userId,{
                forgetPasswordToken:hashedToken,
                forgetPasswordTokenExpiry:Date.now()+3600000
            })
        }
        var transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                user: "c00a63ca94b833",
                pass: "139d8ccfa73740"
            }
        });
        const mailoptions = {
            from:"parthprakash017@gmail.com",
            to:email,
            subject:emailType==="VERIFY"?"Verify Your Email":"Reset your Password",
            html:`<p>Click <a href="${process.env.DOMAIN}/${emailType==="VERIFY"?"verifyemail":"resetpassword"}?token=${hashedToken}">here</a> to
            ${emailType==="VERIFY"?"Verify your Email":"Reset your Password"}</p>`
        }
        const mailresponse = transport.sendMail(mailoptions);
        return mailresponse
    } catch (error:any) {
        throw new Error(error.message)
    }
}

