import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import IconBtn from "../../../../common/IconBtn";
import { COURSE_STATUS } from "../../../../../utils/constant";
import { setStep } from "../../../../../slices/courseSlice";
import { useEffect } from "react";
import { resetCourseState } from "../../../../../slices/courseSlice";
import { useNavigate } from "react-router-dom";
import { editCourseDetails } from "../../../../../services/operations/courseDetailsAPI";


const PublishCourse = () => {

    const { register, handleSubmit, setValue, getValues } = useForm();
    const {course} = useSelector((state) => state.course);
    const dispatch = useDispatch();
    const {token} = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if(course?.status === COURSE_STATUS.PUBLISHED){
            setValue("public", true);
        }
    }, []);

    const goBack = () => {
        dispatch(setStep(2));
    }

    const  goToCourses = () => {
        dispatch(resetCourseState());
        navigate("/dashboard/my-courses");

    }

    const handleCoursePublish = async() => {
        if((course?.status === COURSE_STATUS.PUBLISHED && getValues("public") === true) ||
        (course.status === COURSE_STATUS.DRAFT && getValues("public") === false)){
            //no updation in form
            //no need to make api call
            goToCourses();
            return;
        }
        // if form is updated
        const formData = new FormData();
        formData.append("courseId", course._id);
        const courseStatus = getValues("public") ? 
        COURSE_STATUS.PUBLISHED : COURSE_STATUS.DRAFT;

        formData.append("status", courseStatus);
        setLoading(true);
        const result = await editCourseDetails(formData, token);
        if(result){
            goToCourses();
        }
        setLoading(false);
    }

    const onSubmit = () => {
        handleCoursePublish();
    }


    return (
        <div className="rounded-md border bg-richblack-800 p-6 border-richblack-700">
            <p className="text-2xl font-semibold text-richblack-5">
                Publish Course
            </p>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className="my-6 mb-8">
                    <label htmlFor="public" className="inline-flex items-center text-lg">
                    <input
                        type="checkbox"
                        id="public"
                        {...register("public")}
                        className="rounded h-4 w-4 border-gray-300 bg-richblack-500 text-richblack-400 
                        focus:ring-2 focus:ring-richblack-5"
                    />
                    <span className="ml-2 text-richblack-400">
                        Make this course public
                    </span>
                
                   </label>
                </div>

                <div className="ml-auto flex max-w-max items-center gap-x-4">
                    <button
                        disabled={loading}
                        type="button"
                        onClick={goBack}
                        className="flex cursor-pointer items-center rounded-md bg-richblack-300 gap-x-2 px-5 py-2
                        font-semibold text-richblack-900"
                    >
                        Back
                    </button>

                    <IconBtn type="submit" disabled={loading} text="Save Changes"
                        customClasses="bg-yellow-500 px-4 py-2 rounded-md text-black font-semibold"
                    />
                </div>
            </form>
        </div>
    )
}

export default PublishCourse