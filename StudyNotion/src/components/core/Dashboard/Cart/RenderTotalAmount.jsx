import IconBtn from "../../../common/IconBtn";
import { useSelector } from "react-redux";
import { buyCourse } from "../../../../services/operations/studentFeaturesAPI";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";


const RenderTotalAmount = () => {

    const {total,cart} = useSelector((state) => state.cart);
    const { token } = useSelector((state) => state.auth);
    const { user } = useSelector((state) => state.profile);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleBuyCourse = () => {
        const courses = cart.map((course) => course._id);
        console.log("Bought these courses: ", courses);
        //TODO: API integrate -> payment gateway tak leke jana h
        buyCourse(token, courses, user, navigate, dispatch)
    }

  return (
    <div className="text-white min-w-70 rounded-md border border-richblack-700 bg-richblack-800 p-6">
        <p className="mb-1 text-sm font-medium text-richblack-300">
            Total:
        </p>
        <p className="mb-6 text-3xl font-medium text-yellow-100">
            Rs {total}
        </p>

        <div>
            <IconBtn
            text="Buy Now"
            onclick={handleBuyCourse}
            customClasses={"w-full justify-center bg-yellow-100 px-4 py-2 rounded-md text-black"}
            />
        </div>

    </div>
  )
}

export default RenderTotalAmount
