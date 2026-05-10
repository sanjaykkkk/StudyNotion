import React from 'react'
import { fetchInstructorCourses } from '../../../../services/operations/courseDetailsAPI';
import { getInstructorData } from '../../../../services/operations/profileAPI';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import InstructorChart from './InstructorChart';
import { useNavigate } from 'react-router-dom';



const Instructor = () => {

    const [loading, setLoading] = useState(false);
    const [details, setDetails] = useState([]);
    const [courses, setCourses] = useState([]);
    const [instructorData, setInstructorData] = useState(null);
    const { token } = useSelector((state) => state.auth);
    const {user} = useSelector((state) => state.profile);
    const navigate = useNavigate();

    const [currentChart, setCurrentChart] = useState('revenue');

    useEffect(() => {
        const getCourseDataWithStats = async () => {
            setLoading(true);

            const instructorApiData = await getInstructorData(token);
            const result = await fetchInstructorCourses(token);

            console.log("Instructor API Data:", instructorApiData);

            if(instructorApiData.length){
                setInstructorData(instructorApiData);
            }
            if(result){
                setCourses(result);
            }
            setLoading(false);
        }
        getCourseDataWithStats();
    }, [token]);

    const totalAmount = instructorData?.reduce((acc, curr) => acc + curr.totalAmountGenerated, 0) ;
    const totalStudents = instructorData?.reduce((acc, curr) => acc + curr.totalStudentsEnrolled, 0) ;

  return (
    <div>
        <div className='mx-auto w-11/12 max-w-250 py-10'>
            <div>
                <div className='space-y-2'>
                    <h1 className='text-2xl font-bold text-richblack-5'>
                        Hi {user?.firstName} 👋
                    </h1>
                    <p className='text-richblack-200 font-medium'>
                        Let's start something new
                    </p>
                </div>

                <div className='my-4 flex flex-col-reverse gap-3 md:flex-row md:flex md:h-112.5 md:space-x-4'>
                    <div className='flex flex-col flex-1 rounded-md bg-richblack-800 p-6'>
                        <div className='flex items-center justify-between'>
                            <p className='text-lg font-bold text-richblack-5'>
                                Visualise
                            </p>
                            <div>
                                <button
                                    onClick={() => setCurrentChart('revenue')}
                                    className={`px-2 py-2 rounded-md ${currentChart === 'revenue' ? 'bg-richblack-900 text-yellow-300' 
                                        : 'bg-richblack-800 text-richblack-100'}`}      
                                >
                                    Revenue
                                </button>

                                <button
                                    onClick={() => setCurrentChart('students')}
                                    className={`px-2 py-2 rounded-md ${currentChart === 'students' ? 'bg-richblack-900 text-yellow-300' 
                                        : 'bg-richblack-800 text-richblack-100'}`}      
                                >
                                    Students
                                </button>
                            </div>
                        </div>

                        <InstructorChart
                            courses={instructorData || []}
                            currentChart={currentChart}
                        />
                    </div>

                    <div className='flex min-w-62.5 flex-col rounded-md bg-richblack-800 p-6'>
                        <p className='text-lg font-bold text-richblack-5'>
                            Statistics
                        </p>
                        <div className='mt-4 space-y-4'>
                            <div>
                                <p className='text-lg text-richblack-200'>
                                    Total Courses
                                </p>
                                <p className='text-3xl font-semibold text-richblack-50'>
                                    {courses?.length}
                                </p>
                            </div>

                            <div>
                                <p className='text-lg text-richblack-200'>
                                    Total Students
                                </p>
                                <p className='text-3xl font-semibold text-richblack-50'>
                                    {totalStudents}
                                </p>
                            </div>

                            <div>
                                <p className='text-lg text-richblack-200'>
                                    Total Earnings
                                </p>
                                <p className='text-3xl font-semibold text-richblack-50'>
                                    Rs {totalAmount}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className='rounded-md bg-richblack-800 p-6'>
                <div className='flex items-center justify-between'>
                    <p className='text-lg font-bold text-richblack-5'>
                        Your Courses
                    </p>
                    <button
                        onClick={() => {
                            navigate('/dashboard/my-courses')
                        }}
                        className='text-xs font-semibold text-yellow-300'
                    >
                        View All
                    </button>
                </div>

                <div className='my-4 flex space-x-6'>
                    {
                        courses?.length === 0 ? (
                            <p className='text-sm font-medium text-richblack-300'>
                                You haven't created any courses yet.
                            </p>
                        ) : (
                            courses?.slice(0, 3)?.map((course, index) => {
                                return (
                                    <div className='w-1/3' key={index}>
                                        <img src={course?.thumbnail} alt={course?.name}
                                           className='aspect-video md:h-50 w-full rounded-md object-cover' 
                                        />
                                        <div className='mt-3 w-full'>
                                            <p className='text-sm font-medium text-richblack-50'>
                                                {course?.courseName}
                                            </p>
                                            <div className='mt-1 md:space-x-2 md:flex'>
                                                <p className='text-xs font-medium text-richblack-300'>
                                                    {course?.studentsEnrolled?.length} Students
                                                </p>
                                                <p className='hidden md:block text-xs font-medium text-richblack-300'>
                                                    |
                                                </p>
                                                <p className='text-xs font-medium text-richblack-300'>
                                                    Rs {course?.price}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )
                            })
                        )
                    }
                </div>
            </div>
        </div>
    </div>         
  )
}

export default Instructor
