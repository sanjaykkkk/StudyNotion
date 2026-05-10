import { useEffect } from "react";
import { useForm } from "react-hook-form";
import ReactStars from "react-rating-stars-component";
import { useSelector } from "react-redux";
import { createRating } from "../../../services/operations/courseDetailsAPI";
import IconBtn from "../../common/IconBtn";

const CourseReviewModal = ({setReviewModal}) => {

   const {user} = useSelector((state) => state.profile);
   const {token} = useSelector((state) => state.auth);
   const {courseEntireData} = useSelector((state) => state.viewCourse);

   const {
        register,
        handleSubmit,
        setValue,
        formState: {errors}
    } = useForm();

    useEffect(() => {
        setValue("courseExperience", "");
        setValue("courseRating", 0);
    }, [setValue]);

    const ratingChanged = (newRating) => {
        setValue("courseRating", newRating);
    }

    const onSubmit = async(data) => {
        await createRating(
            {
                courseId: courseEntireData._id,
                rating: data.courseRating,
                review: data.courseExperience
            },
            token
        );
        setReviewModal(false);
    }

  return (
    <div>
        <div className="z-50 my-10 w-11/12 rounded-lg max-w-175 border border-richblack-400 
        bg-richblack-800 fixed left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2">
            {/* Modal header */}
            <div className="flex items-center justify-between rounded-t-lg bg-richblack-700 p-5">
                <p className="text-xl font-semibold text-richblack-5">
                    Add Review
                </p>
                <button
                    onClick={() => setReviewModal(false)}
                    className="text-xl text-richblack-25"
                >
                    Close
                </button>
            </div>

            {/* Modal body */}
            <div className="p-5">
                <div className="flex items-center gap-x-4 justify-center">
                    <img src={user?.image} alt="user Image" 
                        className='aspect-square w-12.5 rounded-full object-cover'
                    />

                    <div>
                        <p className="font-semibold text-richblack-5">
                            {user?.firstName} {user?.lastName}
                        </p>
                        <p className="text-richblack-5 text-sm">
                            Posting Publically
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    onKeyDown={(event) => event.stopPropagation()}
                    className='mt-6 flex flex-col items-center'
                >
                    <ReactStars
                        count={5}
                        value={0}
                        onChange={(ratingChanged) => setValue("courseRating", ratingChanged)}
                        size={24}
                        activeColor="#ffd700"
                    />

                    <div className="flex flex-col w-11/12 space-y-2">
                        <label htmlFor="courseExperience" className="text-sm text-richblack-5">
                            Add Your Experience <sup className="text-pink-500">*</sup>
                        </label>
                        <textarea
                            id='courseExperience'
                            placeholder='Add Your Experience Here'
                            {...register("courseExperience", {required: true})}
                            className='form-style min-h-32.5 w-full resize-x-none'
                        />
                        {
                            errors.courseExperience && (
                                <span>
                                    Please add your experience <sup className="text-pink-500 text-[12px]">*</sup>
                                </span>
                            )
                        }
                    </div>

                    {/* Submit Button */}
                    <div className="mt-6 flex w-11/12 justify-end gap-x-2">
                        <button
                            onClick={() => setReviewModal(false)}
                            className="px-4 py-2 rounded-lg text-sm font-medium bg-richblack-300"
                        >
                            Cancel
                        </button>

                        <IconBtn
                            text="Save"
                            type="submit"
                            customStyles="px-4 py-2 rounded-lg text-sm font-medium text-black bg-yellow-500"
                        />
                    </div>

                </form>
            </div>
        </div>
        <div className="fixed inset-0 z-10 mt-0! grid place-items-center overflow-auto bg-white bg-opacity-10 backdrop-blur-sm over"></div>
    </div>
  )
}

export default CourseReviewModal
