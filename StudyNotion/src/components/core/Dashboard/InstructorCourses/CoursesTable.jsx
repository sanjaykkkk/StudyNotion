import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { COURSE_STATUS } from '../../../../utils/constant';
import ConfirmationModal from '../../../common/ConfirmationModal';
import { deleteCourse, fetchInstructorCourses } from '../../../../services/operations/courseDetailsAPI';
import { useNavigate } from 'react-router-dom';
import { MdDelete } from 'react-icons/md';
import { MdEdit } from 'react-icons/md';
import { formatDate } from '../../../../services/formatDate';
import { HiClock } from 'react-icons/hi';
import { FaCheck } from 'react-icons/fa';


export default function CoursesTable({ courses, setCourses }) {

    const dispatch = useDispatch();
    const {token} = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(false);
    const [confirmationModal, setConfirmationModal] = useState(null);
    const navigate = useNavigate();
    const TRUNCATE_LENGTH = 30;

    const handleCourseDelete = async(courseId) => {
        setLoading(true);

        await deleteCourse({courseId: courseId}, token);
        const result = await fetchInstructorCourses(token);
        if(result){
            setCourses(result);
        }
        setConfirmationModal(null);
        setLoading(false);
    }

    if(loading){
        return (
            <div className='custom-loader'></div>
        );
    }

  return (
    <div className='text-white'>
      <table className='rounded-xl border border-richblack-800'>
        <thead >
            <tr className='flex items-center gap-x-10 rounded-t-md border-b border-b-richblack-800 px-6 py-2 text-richblack-100'>
                <th className='flex-1 text-left text-sm font-medium uppercase sm:w-[40%] text-richblack-100'>
                    Courses
                </th>
                <th className='w-30 text-center text-sm font-medium uppercase text-richblack-100'>
                    Duration
                </th>
                <th className='w-25 text-center text-sm font-medium uppercase text-richblack-100'>
                    Price
                </th>
                <th className='w-25 text-center text-sm font-medium uppercase text-richblack-100'>
                    Actions
                </th>
            </tr>
        </thead>
        <tbody>
            {
                courses?.length === 0 ? (
                    <tr>
                        <td className='py-10 text-center text-2xl font-medium text-richblack-100'>
                            No courses found
                        </td>
                    </tr>
                ) : (
                    courses?.map((course) => (
                        <tr key={course._id} 
                        className='flex items-center gap-x-10 border-b border-richblack-800 px-6 py-8 gap-4'>
                            <td colSpan={1} className='flex flex-1 gap-x-4 p-3 sm:w-[40%]'>
                                <img 
                                    src={course?.thumbnail}
                                    className='md:h-37 md:w-55 rounded-lg object-cover aspect-video'
                                />
                                <div className='flex flex-col gap-1 justify-between'>
                                    <p className='text-lg font-semibold text-richblack-5 mt-3'>
                                        {course.courseName}
                                    </p>
                                    <p className='text-richblack-300 text-xs'>
                                        {
                                            course?.courseDescription.split(" ")?.length > 
                                            TRUNCATE_LENGTH ? 
                                            course.courseDescription.split(" ").slice(0, TRUNCATE_LENGTH)
                                            .join(" ") + "..." : course.courseDescription
                                        }
                                    </p>
                                    <p className='text-[12px] text-white'>
                                        Created: {formatDate(course?.createdAt || course?.updatedAt)}
                                    </p>
                                    {
                                        course.status === COURSE_STATUS.DRAFT ? (
                                            <p className='text-pink-400 flex items-center gap-2 w-fit rounded-full
                                            bg-richblack-700 px-2 py-0.5 text-[12px] font-medium'>
                                                <HiClock size={14} />
                                                DRAFTED
                                            </p>
                                        ) : (
                                            <p className='text-yellow-300 flex items-center gap-2 w-fit rounded-full
                                            bg-richblack-700 px-2 py-0.5 text-[12px] font-medium'>
                                                <div className='flex h-3 w-3 items-center justify-center rounded-full
                                                bg-yellow-300 text-richblack-700'>
                                                    <FaCheck size={8} />
                                                </div>
                                                PUBLISHED
                                            </p>
                                        )
                                    }
                                </div>
                            </td>

                            <td className='flex w-30 items-center justify-center text-sm font-medium text-richblack-100'>
                                2hr 30mins
                            </td>

                            <td className='flex w-25 items-center justify-center text-sm font-medium text-richblack-100'>
                                Rs {course.price}
                            </td>

                            <td className='flex w-25 items-center justify-center text-sm font-medium text-richblack-100'>
                                <button
                                    disabled={loading}
                                    onClick={() => navigate(`/dashboard/edit-course/${course._id}`)}
                                    title='Edit'
                                    className='px-2 transition-all duration-200 hover:scale-110 hover:text-caribbeangreen-300'
                                >
                                    <MdEdit size={20}/>
                                </button>

                                <button
                                    disabled={loading}
                                    onClick={() => {
                                        setConfirmationModal({
                                            text1:"Do you want to delete this course",
                                            text2:"All the data related to this course will be deleted",
                                            btn1Text:"Delete",
                                            btn2Text:"Cancel",
                                            btn1Handler: !loading ? (()=> handleCourseDelete(course._id)):(()=>{}),
                                            btn2Handler: !loading ? (()=> setConfirmationModal(null)):(()=>{})
                                        })
                                    }}
                                    title='Delete'
                                    className='px-1 transition-all duration-200 hover:scale-110 hover:text-red-500'
                                >
                                    <MdDelete size={20} />
                                </button>
                            </td>
                        </tr>
                    )
                ))
            }
        </tbody>

      </table>
      {
        confirmationModal && <ConfirmationModal modalData={confirmationModal} />
      }
    </div>
  )
}

