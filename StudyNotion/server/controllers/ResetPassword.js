const User = require("../models/User");
const mailSender = require("../utils/mailsender");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

//resetPasswordToken
exports.resetPasswordToken = async (req, res) => {
    try {
        //fetch email from request body
        const email  = req.body.email;

        //check if user exists for this email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found with this email"
            });
        }

        //generate token
        const token = crypto.randomUUID();

        //update user by adding token and expiry time
        const updateDetails = await User.findOneAndUpdate(
            { email },
            {
                token: token,
                resetPasswordExpires: Date.now() + 5 * 60 * 1000 // token expires in 5 minutes
            },
            { new: true }
        );
        //create url
        const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";
        const url = `${clientUrl}/update-password/${token}`;
        //send mail containing url
        await mailSender(email, 
            "Password Reset Link",
            `Password Reset Link: ${url} `
        );
        return res.status(200).json({
            success: true,
            message: "Email sent successfully , please check your email to reset your password"
        });

        
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while reset password "
        });
    } 
}


//resetPassword

exports.resetPassword = async (req, res) => {
    try{
        //data fetch from request body
        const { password, confirmPassword, token } = req.body;
        //validation 
        if(password !== confirmPassword){
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            });
        }
        //  get userdetails from database using token
        const userDetails = await User.findOne({ token: token});
        //if no entry - invalid token
        if(!userDetails){
            return res.status(400).json({
                success: false,
                message: "Token is invalid"
            });
        }
        //token time expiry check
        if(userDetails.resetPasswordExpires < Date.now()){
            return res.status(400).json({
                success: false,
                message: "Token has expired, please generate a new token"
            });
        }
        //hash password
        const hashedPassword = await bcrypt.hash(password, 10); 
        //update password
        await User.findOneAndUpdate(
            { token: token }, 
            { password: hashedPassword },
            { new: true }
        );
        //return response
        return res.status(200).json({
            success: true,
            message: "Password reset successfully"
        });

    }
    catch (error) {
        console.log(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong while resetting password"
        });
    }
}