const jwt = require('jsonwebtoken');
require('dotenv').config();

const User = require('../models/User');

//auth
exports.auth = async (req, res, next) => {
    try {
        //extract token from headers
        const authHeader = req.header("Authorization");
        const token =
            (req.cookies && req.cookies.token) ||
            (req.body && req.body.token) ||
            (authHeader ? authHeader.replace("Bearer ", "") : null);

        //if no token is present, return error response
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token is missing"
            });
        }

        //verify token
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            console.log("Decoded token:", decoded);

            const existingUser = await User.findById(decoded.id);
            if (!existingUser) {
                return res.status(401).json({
                    success: false,
                    message: "User not found"
                });
            }

            req.user = decoded;
        }
        catch (error) {
            return res.status(401).json({
                success: false,
                message: "Invalid token"
            });
        }
        next();
    } 
    catch (error) {
        console.log("Error while verifying token:", error);
        return res.status(401).json({
            success: false,
            message: "Token verification failed"
        });
    }
}


//isStudent
exports.isStudent = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Student") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for students only"
            });
        }
        next();
    } 
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role cannot be verified, please try again"
        });
    }
}

//isInstructor
exports.isInstructor = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Instructor") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for instructors only"
            });
        }
        next();
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role cannot be verified, please try again"
        });
    }
}

//isAdmin
exports.isAdmin = async (req, res, next) => {
    try {
        if (req.user.accountType !== "Admin") {
            return res.status(401).json({
                success: false,
                message: "This is a protected route for admins only"
            });
        }
        next();
    } 
    catch (error) {
        return res.status(500).json({
            success: false,
            message: "User role cannot be verified, please try again"
        });
    }
}