import React from 'react'
import { getFullDetailsOfCourse } from '../../../../services/operations/courseDetailsAPI';
import { setEditCourse } from '../../../../slices/courseSlice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import RenderSteps from '../AddCourse/RenderSteps';
import { setCourse } from '../../../../slices/courseSlice';

export default function EditCourse() {

    const dispatch = useDispatch();
    const {courseId} = useParams();
    const {token} = useSelector((state) => state.auth);
    const {course} = useSelector((state) => state.course);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const populateCourseDetails = async() => {
            setLoading(true);
            const result = await getFullDetailsOfCourse(courseId, token);
            if(result?.courseDetails){
                dispatch(setEditCourse(true));
                dispatch(setCourse(result?.courseDetails));
            }
            setLoading(false);
        }
        populateCourseDetails();
    }, []);

    if(loading){
        return (
            <div>
                <p>Loading...</p>
            </div>
        )
    }

  return (
    <div className='text-white'>
      <h1>Edit Course</h1>
      <div>
        {
            course ? (
                <RenderSteps/>
            ) : (
                <p>Course not found</p>
            )
        }
      </div>
    </div>
  )
}
