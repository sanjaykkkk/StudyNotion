const {instance} = require('../config/razorpay');
const Course = require('../models/Course');
const CourseProgress = require("../models/CourseProgress");
const User = require('../models/User');
const mailSender = require('../utils/mailsender');
const {courseEnrollmentEmail} = require('../mail/templates/courseEnrollmentEmail');
const { paymentSuccessEmail } = require("../mail/templates/paymentSuccessEmail");
const { default: mongoose } = require('mongoose');
const crypto = require("crypto");


// Initializing the razorpay order
exports.capturePayment = async (req, res) => {

    const {courses} = req.body;
    const userId = req.user.id;

    if(courses.length === 0){
        return res.json({
            success: false,
            message: "Please provide course id"
        })
    }

    let totalAmount = 0;

    for(const course_id of courses){
        let course;
        try{
            course = await Course.findById(course_id);
            if(!course){
                return res.status(200).json({
                    success: false,
                    message: "Course not found"
                })
            }

            const uid = new mongoose.Types.ObjectId(userId);
            if(course.studentsEnrolled.includes(uid)){
                return res.status(200).json({
                    success: false,
                    message: "User already enrolled in the course"
                })
            }
            totalAmount += course.price;
        }
        catch(err){
            console.error(err);
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }

    const options = {
        amount: totalAmount * 100,
        currency: "INR",
        receipt: Math.random(Date.now()).toString(),
    }

    try{
        const paymentResponse = await instance.orders.create(options);
        res.json({
            success: true,
            data: paymentResponse
        })
    }
    catch(err){
        console.error(err);
        return res.status(500).json({
            success: false,
            message: err.message
        })
    }

}

//verify the payment
exports.verifyPayment = async (req, res) => {
    const razorpay_payment_id = req.body?.razorpay_payment_id;
    const razorpay_order_id = req.body?.razorpay_order_id;
    const razorpay_signature = req.body?.razorpay_signature;
    const courses = req.body?.courses;
    const userId = req.user.id;

    if(!razorpay_payment_id || !razorpay_order_id || !razorpay_signature || !courses || !userId){
        return res.status(200).json({
            success: false,
            message: "Payment failed"
        })
    }

    let body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_SECRET)
        .update(body.toString())
        .digest('hex');

    if(expectedSignature === razorpay_signature){
        // enroll the user in the courses
        await enrollStudents(courses, userId, res);
         
        //return res
        return res.status(200).json({
            success: true,
            message: "Payment verified successfully"
        })
    }
    return res.status(200).json({
        success: false,
        message: "Payment verification failed"
    })

}


const enrollStudents = async (courses, userId, res) => {

    if(!courses || !userId){
        return res.status(200).json({
            success: false,
            message: "Please provide data for Courses and userId"
        })
    }

    console.log("[Payments] Enrolling user", { userId, courses });

    for(const courseId of courses){
        try{
            console.log("[Payments] Enrolling in course", { courseId });
            //find the course and enroll the student in it
            const enrolledCourse = await Course.findByIdAndUpdate(
                {_id: courseId},
                {$push: {studentsEnrolled: userId}},
                {new: true}
            )

            if(!enrolledCourse){
                return res.status(500).json({
                    success: false,
                    message: "Course not found"
                })
            }

            const courseProgress = await CourseProgress.create({
                courseID: courseId,
                userId: userId,
                completedVideos: []
            })

            //find the student and add the course to their list of enrolled courses
            const enrolledStudent = await User.findByIdAndUpdate(
                userId,
                {$push: {
                    courses: courseId,
                    courseProgress: courseProgress._id
                }},
                {new: true}
            )

            console.log("[Payments] User enrolled", {
                userId,
                courseId,
                courseProgressId: courseProgress._id,
                userCoursesCount: enrolledStudent?.courses?.length
            });

            //bacchhe ko email bhejna hai
            const emailResponse = await mailSender(
                enrolledStudent.email,
                `Successfully enrolled in the course ${enrolledCourse.courseName}`,
                courseEnrollmentEmail(enrolledCourse.courseName, `${enrolledStudent.firstName} ${enrolledStudent.lastName}`)
            )

            console.log("Email sent successfully", emailResponse);

        }
        catch(err){
            console.log(err);
            return res.status(500).json({
                success: false,
                message: err.message
            })
        }
    }
}


exports.sendPaymentSuccessEmail = async (req, res) => {
    const {orderId, paymentId, amount} = req.body;

    const userId = req.user.id;

    if(!orderId || !paymentId || !amount || !userId){
        return res.status(400).json({
            success: false,
            message: "Please provide all the required fields"
        })
    }

    try{
        //find the user
        const enrolledStudent = await User.findById(userId);

        await mailSender(
            enrolledStudent.email,
            `Payment Recieved`,
            paymentSuccessEmail(`${enrolledStudent.firstName} ${enrolledStudent.lastName}`,
                amount/100, orderId, paymentId)
        )

    }
    catch(err){
        console.log("Error in sending mail", err);
        return res.status(500).json({
            success: false,
            message: "Could not send email"
        })
    }
}