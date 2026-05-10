import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useDispatch } from "react-redux";
import { login } from "../../../services/operations/authAPI";
import { useNavigate, Link } from "react-router-dom"

function LoginForm() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [showPassword, setShowPassword] = useState(false);

    const {email, password} = formData;

    const handleOnChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            [e.target.name]: e.target.value
        }))
    }

    const handleOnSubmit = (e) => {
        e.preventDefault();
        dispatch(login(email, password, navigate));
    }

    return (
        <form onSubmit={handleOnSubmit}
        className="mt-6 flex w-full flex-col gap-y-4">
            <label className="w-full">
                <p className="mb-1 text-[0.875rem] leading-5.5 text-richblack-5">
                    Email Address <sup className="text-pink-200">*</sup>
                </p>
                <input
                required
                type="text"
                name="email"
                value={email}
                onChange={handleOnChange}
                placeholder="Enter email address"
                style={{
                    boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)"
                }}
                className="w-full rounded-lg bg-richblack-800 p-3 text-richblack-5"
                />
            </label>

            <label className="relative">
                <p className="mb-1 text-[0.875rem] leading-5.5 text-richblack-5">
                    Password <sup className="text-pink-200">*</sup>
                </p>
                <input
                    required
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={password}
                    onChange={handleOnChange}
                    placeholder="Enter password"
                    style={{
                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)"
                    }}
                    className="w-full rounded-lg bg-richblack-800 p-3 pr-12 text-richblack-5"
                />
                <span onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-9.5 z-10 cursor-pointer">
                    {
                        showPassword ? (
                            <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />
                        ) : (
                            <AiOutlineEye fontSize={24} fill="#AFB2BF" />
                        )
                    }
                </span>

                <Link to="/forgot-password" >
                    <p className="mt-1 ml-auto max-w-max text-xs text-blue-100 ">
                        Forgot Password
                    </p>
                </Link>
            </label>
                    
            <button type="Submit"
            className="mt-6 rounded-lg bg-yellow-300 px-3 py-2 text-black font-medium text-richblack-900 ">
                Sign In
            </button>
        </form>
    )
}

export default LoginForm