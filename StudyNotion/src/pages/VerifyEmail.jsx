import OTPInput from 'react-otp-input';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { signup } from '../services/operations/authAPI';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { sendOtp } from '../services/operations/authAPI';
import { Link } from 'react-router-dom';
import { IoIosArrowRoundBack } from "react-icons/io";
import { FaClockRotateLeft } from "react-icons/fa6";

const VerifyEmail = () => {

    const [otp , setOtp] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { signupData, loading } = useSelector((state) => state.auth );

    useEffect(() => {
        if (!signupData) {
            navigate("/signup");
        }
    }, [navigate, signupData])

    const handleOnSubmit = (e) => {
        e.preventDefault();
        const {
            accountType,
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
        } = signupData;
        dispatch(signup(accountType, firstName, lastName, email, password, confirmPassword, otp, navigate));
    }

  return (
    <div className='text-white flex items-center justify-center mt-36 ml-125 w-127 h-92.5 '>
       {
            loading ? (
                <div>Loading...</div>
            ) : (
                <div className='flex flex-col gap-2 p-5'>
                    <h1 className='text-2xl'>Verify Email</h1>
                    <p className='text-richblack-300 text-[20px]'>
                        A verification code has been sent to you. Enter the code below
                    </p>

                    <form onSubmit={handleOnSubmit} className='flex flex-col gap-5 mt-5'>
                        <OTPInput
                            value={otp}
                            onChange={setOtp}
                            numInputs={6}
                            containerStyle="flex w-full gap-2"
                            renderSeparator={<span>-</span>}
                            renderInput={(props) => <input {...props} placeholder='-' 
                            className='flex-1 h-12 text-center text-lg bg-richblack-800 text-white rounded-md border border-richblack-600 focus:border-yellow-50 focus:ring-1 focus:ring-yellow-50'/>}
                        />
                        <button type='submit' className='bg-yellow-400 text-black py-2 rounded-md text-lg font-semibold'>
                            Verify Email
                        </button>
                    </form>

                    <div className='flex flex-row items-center gap-2 justify-between text-richblack-300 text-sm mt-5'>
                        <div className='flex flex-row gap-2'>
                            <Link to="/login" className="flex items-center gap-2 text-richblack-50">
                                <IoIosArrowRoundBack />
                                <span>Back to Login</span>
                            </Link>
                        </div>

                        <button
                        onClick={() => dispatch(sendOtp(signupData.email,navigate))}
                        className='flex flex-row items-center gap-2 text-blue-500'>
                            <FaClockRotateLeft />
                            <span>Resend it</span>
                        </button>
                    </div>
                </div>
            )
       }
    </div>
  )
}

export default VerifyEmail
