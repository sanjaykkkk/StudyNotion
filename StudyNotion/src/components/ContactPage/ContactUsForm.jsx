import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useEffect } from 'react'
import { apiConnector } from '../../services/apiconnector'
import { contactusEndpoint } from '../../services/apis'
import { toast } from 'react-hot-toast'
import CountryCode from '../../data/countrycode.json'

const ContactUsForm = () => {

    const [loading, setLoading] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitSuccessful }
    } = useForm();

    const submitContactForm = async (data) => {
        if (loading) {
            return;
        }
        console.log("Logging Data", data);
        try{
            setLoading(true);
            const response = await apiConnector(
                "POST",
                contactusEndpoint.CONTACT_US_API,
                data
            );
            if (!response?.data?.success) {
                throw new Error(response?.data?.message || "Failed to send message");
            }
            console.log("Logging response", response?.data);
            toast.success("Message sent successfully");
            setLoading(false);
        }
        catch(error){
            console.log("Error:", error.message);
            toast.error(error.message || "Failed to send message");
            setLoading(false);
        }
    }

    useEffect(() => {
        if (isSubmitSuccessful) {
            reset({
                email: "",
                firstname: "",
                lastname: "",
                message: "",
                phonenumber: ""
            })
        }
    }, [isSubmitSuccessful, reset]);

  return (
    <form onSubmit={handleSubmit(submitContactForm)}
    >

        <div className='flex flex-col gap-5'>
            <div className='flex flex-col md:flex-row w-full gap-5'>
                {/* First Name */}
                <div className='flex flex-col w-full'>
                    <label htmlFor='firstname' className='text-[14px] leading-5.5 text-white font-medium'>
                        First Name
                    </label>
                    <input
                        className='bg-richblack-900 text-sm mt-1 text-richblack-5 font-medium w-full p-3 rounded-lg'
                        style={{
                            boxShadow:"inset 0px -1px 0px rgba(255,255,255,0.18)"
                        }}
                        type="text"
                        name='firstname'
                        id='firstname'
                        placeholder='Enter your first name'
                        {...register("firstname", { required: true })}
                    />
                    {
                        errors.firstname && (
                            <span>
                                Please enter your first name
                            </span>
                        )
                    }

                </div>

                {/* Last Name */}
                <div className='flex flex-col w-full'>
                    <label htmlFor='lastname' className='text-[14px] leading-5.5 text-white font-medium'>
                        Last Name
                    </label>
                    <input
                        type="text"
                        name='lastname'
                        id='lastname'
                        placeholder='Enter your last name'
                        {...register("lastname")}
                        className='bg-richblack-900 text-sm mt-1 text-richblack-5 font-medium w-full p-3 rounded-lg'
                        style={{
                            boxShadow:"inset 0px -1px 0px rgba(255,255,255,0.18)"
                        }}
                    />

                </div>

            </div>
            {/* email */}
            <div className='flex flex-col '>
                <label htmlFor='email' className='text-[14px] leading-5.5 text-white font-medium'>
                        Email Address
                </label>
                <input
                    className='bg-richblack-900 text-sm mt-1 text-richblack-5 font-medium w-full p-3 rounded-lg'
                    style={{
                        boxShadow:"inset 0px -1px 0px rgba(255,255,255,0.18)"
                    }}
                    type="email"
                    name='email'
                    id='email'
                    placeholder='Enter your email address'
                    {...register("email", { required: true })}
                />
                {
                    errors.email && (
                        <span>
                            Please enter your email address
                        </span>
                    )
                }
            </div>

            {/* phone number */}
            <div className='flex flex-col w-full gap-2'>

                <label htmlFor="phonenumber" className='text-[14px] leading-5.5 text-white font-medium'>
                    Phone Number
                </label>

                <div className='flex flex-col md:flex-row gap-5'>
                    {/* dropdown */}
                        <select
                            className='bg-richblack-5 text-sm mt-1 text-black font-medium w-[20%] p-3 rounded-lg'
                            style={{
                                boxShadow:"inset 0px -1px 0px rgba(255,255,255,0.18)"
                            }}
                            name="dropdown"
                            id="dropdown"
                            {...register("countrycode", { required: true })}
                        >
                            {
                                CountryCode.map((element, index) => {
                                    return (
                                        <option className="text-black" key={index} value={element.code}>
                                            {element.code} - {element.country}
                                        </option>
                                    )
                                })
                            }
                        </select>

                    <div className='w-[80%]'>
                        <input
                            type="number"
                            name="phonenumber"
                            id="phonenumber"
                            placeholder='12345 67890'
                            className='bg-richblack-900 text-sm mt-1 text-richblack-5 font-medium w-full p-3 rounded-lg'
                            style={{
                                boxShadow:"inset 0px -1px 0px rgba(255,255,255,0.18)"
                            }}
                            {...register("phonenumber",
                                 { 
                                    required: { value: true, message: "Please enter your phone number" }, 
                                    maxLength: { value: 10, message: "Invalid phone number" },
                                    minLength: { value: 8, message: "Invalid phone number" }
                                 }
                            )}
                        />
                        {
                            errors.phonenumber && (
                                <span>
                                    {errors.phonenumber.message}
                                </span>
                            )
                        }
                    </div>
                </div>
            </div>

            {/* message */}
            <div className='flex flex-col'>
                <label htmlFor='message' className='text-[14px] leading-5.5 text-white font-medium'>
                    Message
                </label>
                <textarea
                    className='bg-richblack-900 text-sm mt-1 text-richblack-5 font-medium w-full p-3 rounded-lg'
                    style={{
                        boxShadow: "inset 0px -1px 0px rgba(255,255,255,0.18)"
                    }}
                    name='message'
                    id='message'
                    cols={30}
                    rows={7}
                    placeholder='Enter your message here'
                    {...register("message", { required: true })}
                />
                {
                    errors.message && (
                        <span>
                            Please enter your message.
                        </span>
                    )
                }
            </div>

            <button
            type='submit'
            disabled={loading}
            className={`rounded-md text-center text-sm px-6 py-3 text-[16px] font-semibold ${
                loading
                ? "bg-richblack-500 text-richblack-200 cursor-not-allowed"
                : "bg-yellow-300 text-black"
            }`}
            >
                {loading ? "Sending..." : "Send Message"}
            </button>

        </div>

    </form>
  )
}

export default ContactUsForm
