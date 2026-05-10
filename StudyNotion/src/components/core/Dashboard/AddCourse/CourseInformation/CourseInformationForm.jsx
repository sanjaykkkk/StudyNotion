import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { useState } from "react"
import { toast } from "react-toastify"
import { fetchCourseCategories, addCourseDetails, editCourseDetails } from "../../../../../services/operations/courseDetailsAPI";
import { useEffect } from "react";
import { HiOutlineCurrencyRupee } from "react-icons/hi2";
import RequirementField from "./RequirementField";
import IconBtn from "../../../../common/IconBtn";
import { setCourse, setStep } from "../../../../../slices/courseSlice";
import { MdNavigateNext } from "react-icons/md";
import { COURSE_STATUS } from "../../../../../utils/constant";
import ChipInput from "./ChipInput";
import Upload from "./Upload";


const CourseInformationForm = () => {

    const {
        register,
        handleSubmit,
        setValue,
        getValues,
        formState: { errors }
    } = useForm();

    const dispatch = useDispatch();
    const { token } = useSelector((state) => state.auth);
    const {course, editCourse} = useSelector((state) => state.course);
    const [loading, setLoading] = useState(false);
    const [courseCategories, setCourseCategories] = useState([]);

    useEffect(() => {
        const getCategories = async () => {
            setLoading(true);
            const categories = await fetchCourseCategories();
            if(categories.length > 0){
                setCourseCategories(categories);
            }
            setLoading(false);
        }

        if(editCourse){
            setValue("courseTitle", course.courseName);
            setValue("courseShortDesc", course.courseDescription);
            setValue("coursePrice", course.price);
            setValue("courseTags", course.tag);
            setValue("courseBenefits", course.whatYouWillLearn);
            setValue("courseCategory", course.category);
            setValue("courseRequirements", course.instructions);
            setValue("courseImage", course.thumbnail);
        }
        getCategories();
    },[]);

    const isFormUpdated = () => {
        const currentValues = getValues();
        if(currentValues.courseTitle !== course.courseName ||
        currentValues.courseShortDesc !== course.courseDescription ||
        currentValues.coursePrice !== course.price ||
        currentValues.courseTags.toString() !== course.tag.toString() ||
        currentValues.courseBenefits !== course.whatYouWillLearn ||
        currentValues.courseCategory._id !== course.category._id ||
        currentValues.courseRequirements.toString() !== course.instructions.toString() || 
        currentValues.courseImage !== course.thumbnail ){
            return true;
        }
        else{
            return false;
        }
    }

    // Handle form submission
    const onSubmit = async (data) => {
        if (!token) {
            toast.error("Please log in to continue")
            return
        }
        if(editCourse){
            if(isFormUpdated()){
                const currentValues = getValues();
                const formData = new FormData();

                formData.append("courseId", course._id);
                if(currentValues.courseTitle !== course.courseName){
                    formData.append("courseName", data.courseTitle);
                }

                if(currentValues.courseShortDesc !== course.courseDescription){
                    formData.append("courseDescription", data.courseShortDesc);
                }

                if(currentValues.coursePrice !== course.price){
                    formData.append("price", data.coursePrice);
                }

                if(currentValues.courseTags.toString() !== course.tag.toString()){
                    formData.append("tag", JSON.stringify(data.courseTags));
                }

                if(currentValues.courseBenefits !== course.whatYouWillLearn){
                    formData.append("whatYouWillLearn", data.courseBenefits);
                }

                if(currentValues.courseCategory._id !== course.category._id){
                    formData.append("category", data.courseCategory);
                }

                if(currentValues.courseRequirements.toString() !== course.instructions.toString()){
                    formData.append("instructions", JSON.stringify(data.courseRequirements));
                }

                 if(currentValues.courseImage !== course.thumbnail){
                     formData.append("thumbnailImage", data.courseImage);
                 }

                setLoading(true);
                const result = await editCourseDetails(formData, token);
                setLoading(false);
                if(result){
                    dispatch(setStep(2));
                    dispatch(setCourse(result));
                }
            }
            else{
                toast.error("No changes made so far")
            }
            return;
        }
        
        const formData = new FormData();
        formData.append("courseName", data.courseTitle);
        formData.append("courseDescription", data.courseShortDesc);
        formData.append("price", data.coursePrice);
        formData.append("tag", JSON.stringify(data.courseTags));
        formData.append("whatYouWillLearn", data.courseBenefits);
        formData.append("status", COURSE_STATUS.DRAFT);
        formData.append("instructions", JSON.stringify(data.courseRequirements));
        formData.append("category", data.courseCategory);
        formData.append("thumbnail", data.courseImage);

        setLoading(true);
        const result = await addCourseDetails(formData, token);
        if(result){
            dispatch(setStep(2));
            dispatch(setCourse(result));
        }
        setLoading(false);
        console.log("Form Data: ", formData);
    }

  return (
    <form
    onSubmit={handleSubmit(onSubmit)}
    className="rounded-md border border-richblack-700 bg-richblack-800 p-6 space-y-8"
    >
        <div className="flex flex-col space-y-2">
            <label htmlFor="courseTitle" className="text-sm text-richblack-5">
                Course Title<sup>*</sup>
            </label>
            <input
                id="courseTitle"
                placeholder="Enter Course Title"
                {...register("courseTitle", { required: true })}
                className="w-full form-style"
            />
            {
                errors.courseTitle && (
                    <span className="ml-2 text-xs tracking-wide text-pink-500">
                        Course Title is Required<sup>*</sup>
                    </span>
                )
            }
        </div>

        <div className="flex flex-col space-y-2">
            <label htmlFor="courseShortDesc" className="text-sm text-richblack-5">
                Course Short Description <sup>*</sup>
            </label>
            <textarea
                id="courseShortDesc"
                placeholder="Enter Description"
                {...register("courseShortDesc", { required: true })}
                className="min-h-35 w-full form-style resize-x-none"
            />
            {
                errors.courseShortDesc && (
                    <span className="ml-2 text-xs tracking-wide text-pink-500">
                        Course Description is Required<sup>*</sup>
                    </span>
                )
            }
        </div>

        <div className="flex flex-col space-y-2 ">
            <label htmlFor="coursePrice" className="text-sm text-richblack-5">
                Course Price<sup className="text-pink-500">*</sup>
            </label>
            <div className="relative">
                <input
                id="coursePrice"
                placeholder="Enter Course Price"
                {...register("coursePrice", { 
                    required: true,
                    valueAsNumber: true,
                    pattern: {
                        value: /^(0|[1-9]\d*)(\.\d+)?$/,
                    }
                })}
                className="w-full form-style pl-12!"
                />
                <HiOutlineCurrencyRupee className="absolute top-1/2 left-3 inline-block -translate-y-1/2 text-2xl text-richblack-500"/>
            </div>
            {
                errors.coursePrice && (
                    <span className="ml-2 text-xs tracking-wide text-pink-500">
                        Course Price is Required<sup>*</sup>
                    </span>
                )
            }
        </div>

        <div className="flex flex-col space-y-2 ">
            <label htmlFor="courseCategory" className="text-sm text-richblack-5">
                Course Category<sup className="text-pink-500">*</sup>
            </label>
            <select
                id="courseCategory"
                defaultValue=""
                {...register("courseCategory", { required: true })}
                className="w-full form-style"
            >
                <option value="" disabled>Choose a Category</option>

                {
                    !loading && courseCategories.map((category,index) => (
                        <option key={index} value={category?._id}>
                            {category?.name}
                        </option>
                    ))
                }
            </select>
            {
                errors.courseCategory && (
                    <span className="ml-2 text-xs tracking-wide text-pink-500">
                        Course Category is Required<sup>*</sup>
                    </span>
                )
            }
        </div>

        {/* Create a custom component for tags input */}
        <ChipInput
            label="Tags"
            name="courseTags"
            placeholder="Enter tags and press enter"
            register={register}
            errors={errors}
            setValue={setValue}
            getValues={getValues}
        />

        {/* Create a custom component for uploading course thumbnail */}
        <Upload
            name="courseImage"
            label="Course Thumbnail"
            register={register}
            errors={errors}
            setValue={setValue}
            editData={editCourse ? course?.thumbnail : null}
        />


        {/* Benefits of the course */}
        <div className="flex flex-col space-y-2">
            <label htmlFor="courseBenefits" className="text-sm text-richblack-5">
                Benefits of the Course<sup className="text-pink-500">*</sup>
            </label>
            <textarea
                id="courseBenefits"
                placeholder="Enter Benefits of the Course"
                {...register("courseBenefits", { required: true })}
                className="min-h-35 w-full form-style resize-x-none"
            />
            {
                errors.courseBenefits && (
                    <span className="ml-2 text-xs tracking-wide text-pink-500">
                        Course Benefits is Required<sup>*</sup>
                    </span>
                )
            }
        </div>

        <RequirementField
            name="courseRequirements"
            label="Requirements/Instructions"
            register={register}
            errors={errors}
            setValue={setValue}
            getValues={getValues}
        />

        <div className="flex justify-end gap-x-2">
            {
                editCourse && (
                    <button
                        onClick={() => dispatch(setStep(2))}
                        disabled={loading}
                        className="flex items-center gap-x-2 bg-richblack-300 cursor-pointer rounded-md px-5 py-2
                        font-semibold text-richblack-900"
                        >
                            Continue Without Saving
                        </button>
                )
            }

            <IconBtn
                type="submit"
                disabled={loading}
                customClasses="bg-yellow-100 px-4 py-2 flex text-black items-center gap-2 rounded-md font-semibold"
                text={!editCourse ? "Next" : "Save Changes"}
            >
                <MdNavigateNext/>
            </IconBtn>


        </div>


    </form>
  )
}

export default CourseInformationForm
