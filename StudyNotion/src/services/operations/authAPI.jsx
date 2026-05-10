import { toast } from "react-hot-toast";
import { apiConnector } from "../apiconnector";
import { endpoints } from "../apis";
import { setLoading, setToken } from "../../slices/authSlice";
import { setUser } from "../../slices/profileSlice";
import { resetCart } from "../../slices/cartSlice";

const {
    SENDOTP_API,
    SIGNUP_API,
    LOGIN_API,
    RESETPASSTOKEN_API,
    RESETPASSWORD_API,
} = endpoints;

export function sendOtp(email, navigate){
    return async (dispatch) => {
        const toastId = toast.loading("Loading...")
        dispatch(setLoading(true))
        try {
            const response = await apiConnector("POST", SENDOTP_API, { 
                email,
                checkUserPresent: true,
            })
            console.log("SENDOTP API RESPONSE", response)

            console.log(response.data.success)

            if(!response.data.success){
                throw new Error(response.data.message)
            }

            toast.success("OTP sent successfully")
            navigate("/verify-email") 
        } 
        catch (error) {
            console.error("SENDOTP API ERROR:", error)
          const message = error?.response?.data?.message || "Could not send OTP"
          toast.error(message)
        } 
        
        dispatch(setLoading(false))
        toast.dismiss(toastId)
    }
}


export function signup(
    accountType,
    firstName,
    lastName,
    email,
    password,
    confirmPassword,
    otp,
    navigate
) {
    return async (dispatch) => {
        const toastId = toast.loading("Loading...")
        dispatch(setLoading(true))
        try {
            const response = await apiConnector("POST", SIGNUP_API, {
                accountType,
                firstName,
                lastName,
                email,
                password,
                confirmPassword,
                otp,
            })

            console.log("SIGNUP API RESPONSE", response)

            if(!response.data.success){
                throw new Error(response.data.message)
            }

            toast.success("Signup successful")
            navigate("/login")
        } 
        catch (error) {
            console.error("SIGNUP API ERROR:", error)
          const message = error?.response?.data?.message || "Signup failed"
          toast.error(message)
            navigate("/signup")
        }
        dispatch(setLoading(false))
        toast.dismiss(toastId)
    }
}

export function login(email, password, navigate) {
    return async (dispatch) => {

        const toastId = toast.loading("Loading...")
        dispatch(setLoading(true))
        try {
            const response = await apiConnector("POST", LOGIN_API, {
                email,
                password,
            })

            console.log("LOGIN API RESPONSE", response)

            if(!response.data.success){
                throw new Error(response.data.message)
            }

            const token = response?.data?.token || response?.data?.data?.token
            const user = response?.data?.user || response?.data?.data?.user

            if (!token || !user) {
              throw new Error("Invalid login response")
            }

            toast.success("Login successful")
            dispatch(setToken(token))

            const userImage = user?.image
              ? user.image
              : `https://api.dicebear.com/5.x/initials/svg?seed=${user.firstName} ${user.lastName}`
            const enrichedUser = {
              ...user,
              image: userImage
            }
            dispatch(setUser(enrichedUser))
            localStorage.setItem("token", JSON.stringify(token))
            localStorage.setItem("user", JSON.stringify(enrichedUser))
            navigate("/")
        }
        catch (error) {
            console.error("LOGIN API ERROR:", error)
            toast.error("Login failed")
        }
        dispatch(setLoading(false))
        toast.dismiss(toastId)
    }
}

// export function getPasswordResetToken(email, setEmailSent) {
//   return async (dispatch) => {
//     const toastId = toast.loading("Loading...")
//     dispatch(setLoading(true))
//     try {
//       const response = await apiConnector("POST", RESETPASSTOKEN_API, {
//         email,
//       })

//       console.log("RESETPASSTOKEN RESPONSE............", response)

//       if (!response.data.success) {
//         throw new Error(response.data.message)
//       }

//       toast.success("Reset Email Sent")
//       setEmailSent(true)
//     } catch (error) {
//       console.log("RESETPASSTOKEN ERROR............", error)
//       toast.error("Failed To Send Reset Email")
//     }
//     toast.dismiss(toastId)
//     dispatch(setLoading(false))
//   }
// }


export function resetPassword(password, confirmPassword, token, navigate) {
  return async (dispatch) => {
    const toastId = toast.loading("Loading...")
    dispatch(setLoading(true))
    try {
      const response = await apiConnector("POST", RESETPASSWORD_API, {
        password,
        confirmPassword,
        token,
      })

      console.log("RESETPASSWORD RESPONSE............", response)

      if (!response.data.success) {
        throw new Error(response.data.message)
      }

      toast.success("Password Reset Successfully")
      if (navigate) {
        navigate("/login")
      }
    } catch (error) {
      console.log("RESETPASSWORD ERROR............", error)
      const message = error?.response?.data?.message || "Failed To Reset Password"
      toast.error(message)
    }
    toast.dismiss(toastId)
    dispatch(setLoading(false))
  }
}



export function logout(navigate) {
    return (dispatch) => {
        dispatch(setToken(null))
        dispatch(setUser(null))
        dispatch(resetCart())
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        toast.success("Logged out successfully")
        navigate("/")
    }
}

export function getPasswordResetToken(email,setEmailSent){
  return async(dispatch)=>{
    dispatch(setLoading(true));
    try{
      const response=await apiConnector("POST",RESETPASSTOKEN_API,{
        email
      });
      console.log("RESET PASSWORD TOKEN RESPONSE....",response);
      if(!response.data.success){
        throw new Error(response.data.message);
      }

      toast.success("Reset Email Sent");
      setEmailSent(true);
    }
    catch(error){
      console.log("Reset password token error",error);
      toast.error("Failed to send email for resetting password");
    }
    dispatch(setLoading(false));
  }
}
