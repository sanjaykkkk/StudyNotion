import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { getPasswordResetToken } from "../services/operations/authAPI";
import { GoArrowLeft } from "react-icons/go";



const ForgotPassword = () => {

    const [emailSent, setEmailSent] = useState(false);
    const [ email, setEmail] = useState("");

    const { loading } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const handleOnSubmit = (e) => {
        e.preventDefault();
        dispatch(getPasswordResetToken(email, setEmailSent));
    }

  return (
    <div className="text-white flex justify-center items-center flex-col">
       {
        loading ? (
            <div>Loading...</div>
        ) : (
            <div className="mx-auto mt-35 max-w-100 space-y-4">
                <h1 className="font-medium text-2xl ">
                    {
                        !emailSent ? "Reset Your Password" : "Check Your Email"
                    }
                </h1>

                <p className="font-normal text-sm text-richblack-300">
                    {
                        !emailSent ? 
                        "Have no fear. We will email you instructions to reset your password If you don't have access to your email we can try account recovery" 
                         :
                         `We have sent the reset email to ${email}`
                    }
                </p>

                <form onSubmit={handleOnSubmit}>
                    {
                        !emailSent && (
                            <label className="space-y-2">
                                <p className="text-xs font-medium text-richblack-200">
                                    Email Address <sup className="text-pink-400">*</sup>
                                </p>
                                <input
                                    required
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    className="w-full px-3 py-2 bg-richblack-600 text-richblack-5 rounded-md"
                                />
                            </label>
                        )
                    }

                    <button type="submit"
                        className="w-full py-2 px-3 bg-yellow-400 text-black font-semibold rounded-md mt-8"
                    >
                        {
                            !emailSent ? "Reset Password" : "Resend Email"
                        }
                    </button>
                </form>

                <div className="inline-flex items-center gap-2">
                    <Link to="/login" className="inline-flex items-center gap-2">
                        <GoArrowLeft className="text-white"/>
                        <p className="font-normal text-sm">Back to Login</p>
                    </Link>
                </div>
            </div>
        )
       }
    </div>
  )
}

export default ForgotPassword
