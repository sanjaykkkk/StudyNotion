const User = require('../models/User');
const OTP = require('../models/OTP');
const otpGenerator = require('otp-generator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const Profile = require('../models/Profile');
const mailSender = require('../utils/mailsender');
const { passwordUpdated } = require('../mail/templates/passwordUpdated');

//send OTP
exports.sendOTP = async (req, res) => {
    try {
        //fetch email from request body
        const { email } = req.body;

        //check if user with the email already exists
        const checkUserPresent = await User.findOne({ email});

        //if user already exists, send error response
        if (checkUserPresent) {
            return res.status(401).json({
                success: false,
                message: "User already registered"
            });
        }

        //generate otp
        var otp = otpGenerator.generate(6, { 
            upperCaseAlphabets: false, 
            lowerCaseAlphabets: false, 
            specialChars: false 
        });
        console.log("Generated OTP:", otp);

        //check unique otp or not
        let result = await OTP.findOne({ otp: otp});

        while(result) {
            otp = otpGenerator.generate(6, {
                upperCaseAlphabets: false,
                lowerCaseAlphabets: false,
                specialChars: false
            });
            result = await OTP.findOne({ otp: otp});
        }

        const otpPayload = { email, otp };

        //store otp in database
        const otpBody = await OTP.create(otpPayload);
        console.log("DB ENTRY FOR OTP CREATED");
        console.log(otpBody);

        //send success response
        return res.status(200).json({
            success: true,
            message: "OTP sent successfully to your email",
            otp: otp
        });
    }
    catch (error) {
        console.log("Error while sending OTP:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }

}

//singup
exports.signUp = async (req, res) => {
    try { 
        //fetch data from request body
        const { 
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            accountType, 
            contactNumber,
            otp
        } = req.body;
        //validate krlo
        if (!firstName || !lastName || !email || !password || !confirmPassword || !otp) {
            return res.status(403).json({
                success: false,
                message: "All fields are required"
            });
        }
        //2 passwords match krlo
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Password and confirm password do not match"
            });
        }
        //check if user with the email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(401).json({
                success: false,
                message: "User already registered"
            });
        }

        //find the most recent OTP stored for the user
        const recentOTP = await OTP.findOne({ email }).sort({ createdAt: -1 });
        console.log("Recent OTP from DB:", recentOTP?.otp);
        console.log("OTP from request:", otp);
        //validate the OTP
        if (!recentOTP) {
            //otp not found
            return res.status(404).json({
                success: false,
                message: "OTP not found"
            });
        }
        else if (otp !== recentOTP.otp) {
            return res.status(400).json({
                success: false,
                message: "Invalid OTP"
            });
        }
        //Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        //entry in database
        const profileDetails = await Profile.create({ 
            gender: null,
            dateOfBirth: null,
            about: null,
            contactNumber: null
        });

        //create user
        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            accountType,
            contactNumber,
            additionalDetails: profileDetails._id,
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`
        });
        return res.status(200).json({
            success: true,
            message: "User is registered successfully",
            user
        });
    }
    catch (error) {
        console.log("Error while creating user:", error);
        return res.status(500).json({
            success: false,
            message: "User cannot be registered, please try again"
        });
    }
}

//login
exports.login = async (req, res) => {
    try {
        //fetch data from request body
        const { email, password } = req.body;
        //validate krlo
        if (!email || !password) {
            return res.status(403).json({
                success: false,
                message: "All fields are required, please try again"
            });
        }
        //user check krlo
        const user = await User.findOne({ email }).populate("additionalDetails");
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found, please sign up"
            });
        }
        //password match krlo,jwt token bnao
        if(await bcrypt.compare(password, user.password)) {
            const payload = {
                id: user._id,
                email: user.email,
                accountType: user.accountType
            };
            const token = jwt.sign(payload, process.env.JWT_SECRET, { 
                expiresIn: '10h'
            });
            user.token = token;
            user.password = undefined;
            

            //create cookie and send response
            const options = {
                expires: new Date(Date.now() + 3*24*60*60*1000), //cookie expires in 3 days
                httpOnly: true
            }
            res.cookie('token', token, options).status(200).json({
                success: true,
                token,
                user,
                message: "User logged in successfully"
            });
            
        }
        else {
            return res.status(401).json({
                success: false,
                message: "Password is incorrect, please try again"
            });
        }

    } 
    catch (error) {
        console.log("Error while logging in user:", error);
        return res.status(500).json({
            success: false,
            message: "Login failed, please try again"
        });
    }
}

//changePassword
exports.changePassword = async (req, res) => {
    try{
        //fetch data from request body
        const { oldPassword, newPassword, confirmNewPassword } = req.body;
        //get oldPassword, newPassword, confirmNewPassword
        
        
        //validation
        if (!oldPassword || !newPassword || !confirmNewPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }
        if (newPassword !== confirmNewPassword) {
            return res.status(400).json({
                success: false,
                message: "New password and confirm new password do not match"
            });
        }

        //update password in database
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        if (await bcrypt.compare(oldPassword, user.password)) {
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            await User.findByIdAndUpdate(req.user.id, { password: hashedPassword });
            return res.status(200).json({
                success: true,
                message: "Password updated successfully"
            });
        }
        else {

            return res.status(401).json({
                success: false,
                message: "Old password is incorrect, please try again"
            });
        }

    } catch (error) {
        console.log("Error while changing password:", error);
        return res.status(500).json({
            success: false,
            message: "Password change failed, please try again"
        });
    }
}