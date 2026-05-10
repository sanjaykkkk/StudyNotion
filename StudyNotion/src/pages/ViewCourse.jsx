import React, { useEffect, useState } from 'react'
import { Outlet, useParams } from 'react-router-dom'
import { getFullDetailsOfCourse } from '../services/operations/courseDetailsAPI';
import { setCompletedLectures, setCourseEntireData, setCourseSectionData, setTotalNoOfLectures } from '../slices/viewCourseSlice';
import { useDispatch, useSelector } from 'react-redux';
import VideoDetailsSidebar from '../components/core/ViewCourse/VideoDetailsSidebar';
import CourseReviewModal from '../components/core/ViewCourse/CourseReviewModal';
import { MdSpaceDashboard } from 'react-icons/md';
import { useRef } from 'react';
import useOnClickOutsideProfile from '../hooks/useOnClickOutside';


const ViewCourse = () => {

    const [reviewModal, setReviewModal] = useState(false);
    const {courseId} = useParams();
    const {token} = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const [show, setShow] = useState(false);
    const stickRef = useRef();
    const showRef = useRef();

    const showHandler = () => {
        setShow(false);
    }

    useEffect(() => {
        const setCourseSpecificDetails = async() => {
            const courseData = await getFullDetailsOfCourse(courseId, token);
            dispatch(setCourseSectionData(courseData.courseDetails.courseContent));
            dispatch(setCourseEntireData(courseData.courseDetails));
            dispatch(setCompletedLectures(courseData.completedVideos));

            let lectures = 0;
            courseData?.courseDetails?.courseContent?.forEach((sec) => {
                lectures += sec.subSection.length
            })
            dispatch(setTotalNoOfLectures(lectures));
        }
        setCourseSpecificDetails();
    },[]);

    useOnClickOutsideProfile(showRef, stickRef, showHandler);

  return (
    <div className='relative flex'>
      <div className={`z-50 ${show ? `left-0` : `-left-80 absolute`} flex min-h-[calc(100vh-3.5rem)] 
      sm:relative sm:left-0 absolute transition-all duration-500`} ref={showRef}>
        <VideoDetailsSidebar setReviewModal={setReviewModal} />
      </div>

      <button
          onClick={() => {
            setShow(!show);
          }}
          ref={stickRef}
          className='fixed bottom-4 right-10 shadow-2xl hover:scale-95 transition-all
          duration-200 z-40 p-5 rounded-full bg-yellow-300 sm:hidden'
      >
        <MdSpaceDashboard fontSize={20} />
      </button>

      <div className='h-[calc(100vh-3.5rem)] relative flex-1 overflow-auto'>
        <div className='mx-6'>
            <Outlet />
        </div>
      </div>
      {
        reviewModal && <CourseReviewModal setReviewModal={setReviewModal} />
      }
    </div>
  )
}

export default ViewCourse
