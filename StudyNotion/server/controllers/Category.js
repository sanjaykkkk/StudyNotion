
const Category = require("../models/category");

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

// Create Category handler
exports. createCategory = async (req, res) => {
    try{
        //fetch data
        const { name,description} = req.body;
        if(!name || !description){
            return res.status(400).json({
                success:false,
                message:"All fields are required"
            })
        }
        //create category in database
        const categoryDetails = await Category.create({
            name:name,
            description:description
        });
        console.log(categoryDetails);

        //return response
        return res.status(200).json({
            success: true,
            message: "Category created successfully",
            data:categoryDetails
        });

    }
    catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

//get all categories handler
exports.showAllCategories = async (req,res) => {
    try{
        const allCategories = await Category.find({} ,{name:true,description:true});
        res.status(200).json({
            success:true,
            message:"All categories fetched successfully",
            data:allCategories
        })

    }
    catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}


//categoryPageDetails

exports.categoryPageDetails = async (req,res) => {
    try{
        const { categoryId } = req.body;
        console.log("Printing Category ID:"+categoryId);

        //get courses
        const selectedCategory = await Category.findById(categoryId).populate({
            path:"courses",
            match: { status: "Published" },
            populate: [
                { path: "ratingAndReviews" },
                { path: "instructor", select: "firstName lastName" }
            ]
        }).exec();

        console.log("Selected Category:" , selectedCategory);
        console.log("Selected Category Negation:", !selectedCategory);

        //Handle the case
        if(!selectedCategory){
            console.log("Category not found.");
            return res.status(404).json({
                success: false,
                message:"Category not found"
            })
        }

        if(selectedCategory.courses.length === 0){
            console.log("No courses found for gthe selected category.");
            return res.status(404).json({
                success: false,
                message: "No courses found for the selected category."
            })
        }

        //get course for other category
        const categoriesExceptSelected = await Category.find({
            _id: { $ne: categoryId}
        });

        let differentCategory = null;
        if (categoriesExceptSelected.length > 0) {
            const randomCategoryId = categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]._id;
            differentCategory = await Category.findById(randomCategoryId)
                .populate({
                    path: "courses",
                    match: { status: "Published" },
                    populate: [
                        { path: "ratingAndReviews" },
                        { path: "instructor", select: "firstName lastName" }
                    ]
                })
                .exec();
        }

        const allCategories = await Category.find({}).populate({
            path: "courses",
            match: { status: "Published" },
            populate: [
                { path: "ratingAndReviews" },
                { path: "instructor", select: "firstName lastName" }
            ]
        }).exec();
        const allCourses = allCategories.flatMap((category) => category.courses || []);
        const mostSellingCourses = allCourses
            .sort((a, b) => (b.sold || 0) - (a.sold || 0))
            .slice(0, 10);
        res.status(200).json({
            success: true,
            data: {
                selectedCategory,
                differentCategory,
                mostSellingCourses
            }
        })
    }
    catch(error){
        return res.status(500).json({
            success: false,
            message: "Internal server error",
            error:error.message
        })
    }
}