import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { Link } from "react-router-dom";
import { resetPassword } from "../services/operations/authAPI";
import { GoArrowLeft } from "react-icons/go";

const UpdatePassword = () => {
    
    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();
    const { id: token } = useParams();

    const [formData, setFormData] = useState({
        password: "",
        confirmPassword: "",
    })

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const { loading } = useSelector((state) => state.auth);

    const { password, confirmPassword } = formData;

    const handleOnChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            [e.target.name]: e.target.value,
        }))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        const resolvedToken = token || location.pathname.split("/").at(-1);
        dispatch(resetPassword(password, confirmPassword, resolvedToken, navigate))
    }

  return (
    <div className="text-white flex justify-center items-center flex-col mt-35 max-w-80 mx-auto">
        {
            loading ? (
                <div>Loading...</div>
            ) : (
                <div className="space-y-4">
                    <h1 className="font-semibold text-2xl">
                        Choose new password
                    </h1>
                    <p className="text-richblack-300 text-sm font-normal">
                        Almost done. Enter your new password and you're all set.
                    </p>
                    <form onSubmit={handleOnSubmit} className="gap-4 flex flex-col">
                        <label className="space-y-2">
                            <p className="text-xs font-medium text-richblack-200">
                                New Password <sup className="text-pink-500">*</sup>
                            </p>
                            <input
                                required
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleOnChange}
                                placeholder="Password"
                                className="relative w-full px-3 py-2 bg-richblack-600 text-richblack-5 rounded-md"
                            />

                            <span 
                                onClick={() => setShowPassword((prev) => !prev)}
                                className="absolute translate-x-[-150%] translate-y-[50%] cursor-pointer"
                                >
                                {
                                    showPassword ? <AiFillEyeInvisible fontSize={20} className="text-richblack-300"/> 
                                    : <AiFillEye fontSize={20} className="text-richblack-300"/>
                                }
                            </span>
                        </label>

                        <label className="space-y-2">
                            <p className="text-xs font-medium text-richblack-200">
                                Confirm New Password <sup className="text-pink-500">*</sup>
                            </p>
                            <input
                                required
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirmPassword"
                                value={confirmPassword}
                                onChange={handleOnChange}
                                placeholder="Confirm Password"
                                className="relative w-full px-3 py-2 bg-richblack-600 text-richblack-5 rounded-md"
                            />

                            <span 
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                className="absolute translate-x-[-150%] translate-y-[50%] cursor-pointer"
                                >
                                {
                                    showConfirmPassword ? <AiFillEyeInvisible fontSize={20} className="text-richblack-300"/> 
                                    : <AiFillEye fontSize={20} className="text-richblack-300"/>
                                }
                            </span>
                        </label>

                        <button type="submit"
                            className="w-full py-2 px-3 bg-yellow-400 text-black font-semibold rounded-md mt-8"
                        >
                            Reset Password
                        </button>
                    </form>

                    <div className="inline-flex items-center gap-2">
                        <Link to="/login" className="inline-flex items-center gap-2">
                            <GoArrowLeft className="text-white"/>
                            <p>Back to Login</p>
                        </Link>
                    </div>
                </div>
            )
        }
    </div>
  )
}

export default UpdatePassword
