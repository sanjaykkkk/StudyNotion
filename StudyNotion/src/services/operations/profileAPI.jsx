import { toast } from "react-toastify";
import { apiConnector } from "../apiconnector";
import { setLoading, setUser }  from "../../slices/profileSlice";
import { profileEndpoints } from "../apis";
import { logout } from "./authAPI";

const {
    GET_USER_DETAILS_API,
    GET_USER_ENROLLED_COURSES_API,
    GET_INSTRUCTOR_DATA_API
} = profileEndpoints;

export function getUserDetails(token,navigate){
    return async (dispatch) => {
        const toastId = toast.loading("Loading...")
        dispatch(setLoading(true))
        try{
            const response = await apiConnector("GET", GET_USER_DETAILS_API, null, {
                Authorization: `Bearer ${token}`
            });
            console.log("GET_USER_DETAILS_API RESPONSE............", response);

            if(!response.data.success){
                throw new Error(response.data.message);
            }
            const userDetails = response.data.userDetails;
            const userImage = userDetails.image 
            ? userDetails.image
            : `https://api.dicebear.com/5.x/initials/svg?seed=${userDetails.firstName} ${userDetails.lastName}`
            dispatch(setUser({
                ...userDetails,
                image: userImage
            }));
        }
        catch(error){
            dispatch(logout(navigate));
            console.log("GET_USER_DETAILS_API ERROR............", error);
            toast.error("Could not get user details");
        }
        finally{
            toast.dismiss(toastId);
            dispatch(setLoading(false)); 
        }
    }

}

export async function getUserEnrolledCourses(token){
    const toastId = toast.loading("Loading...")
    let result = [];
    try{
        console.log("BEFORE Calling Backend API for enrolled courses");
        const response = await apiConnector(
            "GET",
            GET_USER_ENROLLED_COURSES_API,
            null,
            {
                Authorization: `Bearer ${token}`
            }
        )
        console.log("After calling Backend API for enrolled courses");

        if(!response.data.success){
            throw new Error(response.data.message);
        }
        result = response.data.data;
    }
    catch(error){
        console.log("GET_USER_ENROLLED_COURSES_API ERROR............", error);
        toast.error("Could not get enrolled courses");
    }
    finally{
        toast.dismiss(toastId);
    }
    return result;
}

export async function getInstructorData(token){
    const toastId = toast.loading("Loading...")
    let result = [];
    try{
        const response = await apiConnector(
            "GET",
            GET_INSTRUCTOR_DATA_API,
            null,
            {
                Authorization: `Bearer ${token}`
            }
        );
        console.log("GET_INSTRUCTOR_DATA_API RESPONSE............", response);
        result = response?.data?.courses;
    }
    catch(error){
        console.log("GET_INSTRUCTOR_DATA_API ERROR............", error);
        toast.error("Could not get instructor data");
    }
    toast.dismiss(toastId);
    return result;
 
}