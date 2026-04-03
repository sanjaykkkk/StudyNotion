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
        );
        //use populate to replace section/subsection both in the updatedCourseDetails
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
        const { sectionName, sectionId } = req.body;
        //validation
        if(!sectionName || !sectionId){
            return res.status(400).json({
                success:false,
                message:"Missing Properties"
            })
        }
        //update section
        const section = await Section.findByIdAndUpdate(
            sectionId,
            { sectionName },
            { new: true }
        );
        //return response
        return res.status(200).json({
            success:true,
            message:"Section updated successfully",
            section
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
        const { sectionId} = req.body;
        //delete section
        await Section.findByIdAndDelete(sectionId);
        //return response
        return res.status(200).json({
            success:true,
            message:"Section deleted successfully"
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