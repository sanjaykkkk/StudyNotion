const express = require("express");
const router = express.Router();

//Course controllers
const {
    createCourse,
    editCourse,
    getInstructorCourses,
    getFullCourseDetails,
    deleteCourse,
    getAllCourses,
    getCourseDetails
}= require("../controllers/Course");

//Categories controllers
const {
    showAllCategories,
    createCategory,
    categoryPageDetails
} = require("../controllers/Category");

//Section controllers
const {
    createSection,
    updateSection,
    deleteSection
} = require("../controllers/Section");

//SubSection controllers
const {
    createSubSection,
    updateSubSection,
    deleteSubSection
} = require("../controllers/SubSection");

//Rating controllers
const {
    createRating,
    getAverageRating,
    getAllRating
} = require("../controllers/RatingAndReview");

const {
    updateCourseProgress
} = require("../controllers/courseProgress");

//Middleware
const { auth, isInstructor, isStudent, isAdmin } = require("../middleware/auth");




//Course can be created by instructor
router.post("/createCourse", auth, isInstructor, createCourse);
//Edit course
router.post("/editCourse", auth, isInstructor, editCourse);
//Delete course
router.post("/deleteCourse", auth, isInstructor, deleteCourse);


//Get all courses
router.get("/getInstructorCourses", auth, isInstructor, getInstructorCourses);
//Get all courses
router.get("/getFullCourseDetails", auth, getFullCourseDetails);

router.post("/addSection", auth, isInstructor, createSection);
// Update a Section
router.post("/updateSection", auth, isInstructor, updateSection);
// Delete a Section
router.post("/deleteSection", auth, isInstructor, deleteSection);
// Edit Sub Section
router.post("/updateSubSection", auth, isInstructor, updateSubSection);
// Delete Sub Section
router.post("/deleteSubSection", auth, isInstructor, deleteSubSection);
// Add a Sub Section to a Section
router.post("/addSubSection", auth, isInstructor, createSubSection);
// Get all Registered Courses
router.get("/getAllCourses", getAllCourses);
// Get Details for a Specific Courses
router.post("/getCourseDetails", getCourseDetails);


router.post("/updateCourseProgress", auth, isStudent, updateCourseProgress);
// ********************************************************************************************************
//                                      Category routes (Only by Admin)
// ********************************************************************************************************
// Category can Only be Created by Admin
// TODO: Put IsAdmin Middleware here
router.post("/createCategory", auth, isAdmin, createCategory);
router.get("/showAllCategories", showAllCategories);
router.post("/getCategoryPageDetails", categoryPageDetails);

// ********************************************************************************************************
//                                      Rating and Review
// ********************************************************************************************************
router.post("/createRating", auth, isStudent, createRating);
router.get("/getAverageRating", getAverageRating);
router.get("/getReviews", getAllRating);

module.exports = router;

