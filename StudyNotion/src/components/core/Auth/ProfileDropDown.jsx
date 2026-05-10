import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../../services/operations/authAPI";

import IconBtn from "../../common/IconBtn";
import {IoIosArrowDown} from "react-icons/io"
import {MdSpaceDashboard} from "react-icons/md"
import { useNavigate } from "react-router-dom";
import {RiLogoutBoxLine} from "react-icons/ri"
import useOnClickOutside from "../../../hooks/useOnClickOutside";
import { AiOutlineCaretDown } from "react-icons/ai";
import { VscDashboard, VscSignOut } from "react-icons/vsc";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";

const ProfileDropDown = () => {
    const {user} = useSelector((state) => state.profile);
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [open , setOpen] = useState(false);
    const ref = useRef(null);

    useOnClickOutside(ref, () => setOpen(false));

    if(!user){
        return localStorage.setItem("token", null);
    }

    return (
        <button className="relative" onClick={() => setOpen(true)}>

            <div className="flex items-center gap-x-1 ">
               <img src={user?.image} 
               className="aspect-square w-7.5 rounded-full object-cover"
            />
               <AiOutlineCaretDown className="text-sm text-richblack-100"/>
            </div>

            {
                open && (
                    <div
                        onClick={(e) => e.stopPropagation()}
                        ref={ref}
                        className="absolute top-[118%] -right-8 z-1000 divide-y divide-richblack-700
                        overflow-hidden rounded-md border border-richblack-700 bg-richblack-800"
                    >
                        <Link to="/dashboard/my-profile" onClick={() => setOpen(false)}>
                            <div className="flex items-center gap-x-1 w-full px-3 py-2.5 text-sm text-richblack-100
                            hover:bg-richblack-700 hover:text-richblack-25">
                                <VscDashboard className="text-lg"/>
                                Dashboard
                            </div>
                        </Link>

                        <div
                            onClick={() => {
                                dispatch(logout(navigate));
                                setOpen(false);
                            }}
                            className="flex items-center gap-x-1 w-full px-3 py-2.5 text-sm text-richblack-100
                            hover:bg-richblack-700 hover:text-richblack-25"
                        >
                            <VscSignOut className="text-lg"/>
                            Logout
                        </div>

                    </div>
                )
            }
        </button>
    )
}

export default ProfileDropDown;