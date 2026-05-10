import React from 'react'
import ContactUsForm from '../../ContactPage/ContactUsForm'

const ContactFormSection = () => {
  return (
    <div className='mx-auto border border-richblack-700 rounded-lg w-full 
    max-w-3xl p-10 flex flex-col gap-10 shadow-[0_18px_40px_rgba(59,130,246,0.25),0_8px_20px_rgba(34,211,238,0.22)]'>
        <h1 className='text-center text-4xl font-semibold'>
            Get in Touch
        </h1>
        <p className='text-center text-richblack-300 mt-3'>
            We'd love to here for you, Please fill out this form.
        </p>
        <div className='mt-12 mx-auto'>
            <ContactUsForm/>
        </div>
    </div>
  )
}

export default ContactFormSection
