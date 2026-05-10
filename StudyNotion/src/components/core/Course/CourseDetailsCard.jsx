import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import copy from "copy-to-clipboard";
import { toast } from "react-hot-toast";
import { ACCOUNT_TYPE } from "../../../utils/constant";
import { addToCart } from "../../../slices/cartSlice";
import { BsFillCaretRightFill } from "react-icons/bs";
import { FaShareSquare } from "react-icons/fa";


function CourseDetailsCard({ course, setConfirmationModal, handleBuyCourse }) {

    const { user } = useSelector((state) => state.profile);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const {
        thumbnail: ThumbnailImage,
        price: CurrentPrice
    } = course;

    const handleAddToCart = () => {
        if (!user) {
            setConfirmationModal({
                text1: "You are not logged in",
                text2: "Please login to add courses to cart",
                btn1Text: "Login",
                btn2Text: "Cancel",
                btn1Handler: () => navigate("/login"),
                btn2Handler: () => setConfirmationModal(null),
            });
            return;
        }

        if (user?.accountType === ACCOUNT_TYPE.INSTRUCTOR) {
            toast.error("You are an instructor, you cannot buy courses");
            return;
        }

        dispatch(addToCart(course));
    };

    const handleShare = () => {
        copy(window.location.href);
        toast.success("Course link copied to clipboard!");
    }

    return (
        <div className={`flex flex-col gap-4 rounded-md bg-richblack-700 p-4 text-richblack-5`}>
            <img src={ThumbnailImage} 
                alt="Thumbnail"
                className="max-h-75 min-h-45 w-100 rounded-2xl overflow-hidden object-cover md:max-w-full"
            />

            <div className="px-4">
                <div className="space-x-3 pb-4 text-3xl font-semibold">
                    Rs. {CurrentPrice}
                </div>

                <div className="flex flex-col gap-4">
                    <button
                        className="bg-yellow-300 cursor-pointer rounded-md px-5 py-2 font-semibold text-richblack-900"
                        onClick={
                            user && course?.studentsEnrolled.includes(user?._id)
                            ? () => navigate("/dashboard/enrolled-courses")
                            : handleBuyCourse
                        }
                    >
                        {
                            user && course?.studentsEnrolled.includes(user?._id) 
                            ? "Go to Course" : "Buy Now"
                        }
                    </button>

                    {
                        (!user || !course?.studentsEnrolled.includes(user?._id)) && (
                            <button onClick={handleAddToCart}
                                className="cursor-pointer rounded-md bg-richblack-800 px-5 py-2 font-semibold text-richblack-5"
                            > 
                                Add to Cart
                            </button>
                        )
                    }
                </div>

                <div>
                    <p className="pb-3 pt-6 text-center text-sm text-richblack-25">
                        30-Day Money-Back Guarantee
                    </p>
                    <p className="my-2 text-xl font-semibold">
                        This Course Includes:
                    </p>

                    <div className="flex flex-col gap-3 text-sm text-caribbeangreen-100">
                        {
                            course?.instructions?.map((item, index) => (
                                <p key={index} className="flex gap-2">
                                    <BsFillCaretRightFill />
                                    <span>{item}</span>
                                </p>
                            ))
                        }
                    </div>
                </div>

                <div className="text-center">
                    <button
                        className="mx-auto flex items-center gap-2 py-6 text-yellow-300"
                        onClick={handleShare}
                    >
                        <FaShareSquare size={15} />
                        Share
                    </button>
                </div>
            </div>
        </div>
    )

}

export default CourseDetailsCard;