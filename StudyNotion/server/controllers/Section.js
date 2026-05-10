const Section = require('../models/Section');
const Courses = require('../models/Course');

exports .createSection = async (req, res) => {
    try{
        //fetch data
        const { sectionName, courseId } = req.body;
        //validation
        if(!sectionName || !courseId){
            return res.status(400).json({
                success:false,
                message:"Missing Properties"
            })
        }

        //create section
        const newSection = await Section.create({ sectionName });
        //update course with section id
                const updatedCourseDetails = await Courses.findByIdAndUpdate(
                        courseId,
                        { $push: { courseContent: newSection._id } },
                        { new: true }
                )
                    .populate({
                        path: "courseContent",
                        populate: { path: "subSection" },
                    });
        //return response
        return res.status(200).json({
            success:true,
            message:"Section created successfully",
            updatedCourseDetails
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Error creating section",
            error:error.message
        });
    }
}

//update section handler
exports.updateSection = async (req, res) => {
    try{
        //data input from request body
        const { sectionName, sectionId, courseId } = req.body;
        //validation
        if(!sectionName || !sectionId || !courseId){
            return res.status(400).json({
                success:false,
                message:"Missing Properties"
            })
        }
        //update section
        await Section.findByIdAndUpdate(
            sectionId,
            { sectionName },
            { new: true }
        );
        const updatedCourseDetails = await Courses.findById(courseId).populate({
            path: "courseContent",
            populate: { path: "subSection" },
        });
        //return response
        return res.status(200).json({
            success:true,
            message:"Section updated successfully",
            data: updatedCourseDetails
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Error updating section",
            error:error.message
        });
    }
}

//delete section handler
exports.deleteSection = async (req, res) => {
    try{
        //data input from request body
        const { sectionId, courseId } = req.body;
        if (!sectionId || !courseId) {
            return res.status(400).json({
                success: false,
                message: "Missing Properties"
            })
        }
        //delete section
        await Section.findByIdAndDelete(sectionId);
        //remove section from course and return updated course
        const updatedCourseDetails = await Courses.findByIdAndUpdate(
            courseId,
            { $pull: { courseContent: sectionId } },
            { new: true }
        ).populate({
            path: "courseContent",
            populate: { path: "subSection" },
        });
        //return response
        return res.status(200).json({
            success:true,
            message:"Section deleted successfully",
            data: updatedCourseDetails
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            message:"Error deleting section",
            error:error.message
        });
    }
}