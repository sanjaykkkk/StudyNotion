import { studentEndpoints } from "../apis";
import { apiConnector } from "../apiconnector";
import { toast } from "react-toastify";
import rzpLogo from "../../assets/Logo/rzp_logo.png";
import { setPaymentLoading } from "../../slices/courseSlice";
import { resetCart } from "../../slices/cartSlice";


const { COURSE_PAYMENT_API, COURSE_VERIFY_API, SEND_PAYMENT_SUCCESS_EMAIL_API } = studentEndpoints;

function loadScript(src) {
    return new Promise((resolve) => {
        const script = document.createElement("script");
        script.src = src;

        script.onload = () => {
            resolve(true);
        }
        script.onerror = () => {
            resolve(false);
        }
        document.body.appendChild(script);
    });
}


export async function buyCourse(token, courses, userDetails, navigate, dispatch) {
    const toastId  = toast.loading("Loading...");

    try{
        // Load Razorpay script
        const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

        if(!res){
            toast.error("Razorpay SDK failed to load");
            return;
        }

        //initiate the order
        const orderResponse = await apiConnector("POST", COURSE_PAYMENT_API,
                                {
                                    courses
                                },
                                {
                                    Authorization: `Bearer ${token}`
                                });
        
        if(!orderResponse.data.success){
            throw new Error(orderResponse.data.message);
        }

        const orderData = orderResponse?.data?.data || orderResponse?.data?.message;
        if (!orderData?.id) {
            throw new Error("Order data missing from payment response");
        }

        //options for razorpay
        const razorpayKey = (import.meta.env.VITE_RAZORPAY_KEY || "").trim();

        const options  = {
            key: razorpayKey,
            currency: orderData.currency,
            amount: orderData.amount,
            order_id: orderData.id,
            name: "StudyNotion",
            description: "Thank you for purchasing the course",
            prefill: {
                name: `${userDetails.firstName} ${userDetails.lastName}`
            },
            handler: function(response){
                //send successful wala email
                sendPaymentSuccessEmail(response, orderData.amount, token);

                //verify Payment
                verifyPayment({...response, courses}, token, navigate, dispatch);
            }
        }

        if (!options.key) {
            throw new Error("Razorpay key is missing");
        }

        if (!window.Razorpay) {
            throw new Error("Razorpay SDK not available");
        }

        const paymentObject = new window.Razorpay(options);
        paymentObject.open();
    }
    catch(error){
        console.log("PAYMENT API ERROR", error);
        toast.error("Could not make the payment");
    }
    toast.dismiss(toastId);
}


async function sendPaymentSuccessEmail(response, amount, token){
    try{
        await apiConnector("POST", SEND_PAYMENT_SUCCESS_EMAIL_API,{
            orderId: response.razorpay_order_id,
            paymentId: response.razorpay_payment_id,
            amount
        }, {
            Authorization: `Bearer ${token}`
        })
    }
    catch(error){
        console.log("PAYMENT SUCCESS EMAIL ERROR", error);
    }
}


async function verifyPayment(bodyData, token, navigate, dispatch){
    const toastId = toast.loading("Verifying Payment...");
    dispatch(setPaymentLoading(true));

    try{
        const response = await apiConnector("POST", COURSE_VERIFY_API, bodyData, {
            Authorization: `Bearer ${token}`
        });

        if(!response.data.success){
            throw new Error(response?.data?.message);
        }
        toast.success("Payment Successful, you are added to the course");
        navigate("/dashboard/enrolled-courses");
        dispatch(resetCart());
    }
    catch(error){
        console.log("VERIFY PAYMENT API ERROR", error);
        toast.error("Could not verify the payment");
    }
    toast.dismiss(toastId);
    dispatch(setPaymentLoading(false));
}