import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import IconBtn from "../../common/IconBtn";
import { BsChevronDown } from "react-icons/bs";
import { IoIosArrowBack } from "react-icons/io";

const VideoDetailsSidebar = ({setReviewModal}) => {

    const [activeStatus, setActiveStatus] = useState("");
    const [videobarActive, setVideoBarActive] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const {sectionId, subSectionId} = useParams();

    const {
        courseSectionData,
        courseEntireData,
        completedLectures,
        totalNoOfLectures
    } = useSelector((state) => state.viewCourse);

    useEffect(() => {
        ; (() => {
            if(!courseSectionData.length)
                return;

            const currentSectionIndex = courseSectionData.findIndex(
                (data) => data._id === sectionId
            )

            const currentSubSectionIndex = courseSectionData?.[currentSectionIndex]?.subSection.findIndex(
                (data) => data._id === subSectionId
            )

            const activeSubSectionId = courseSectionData[currentSectionIndex]?.subSection?.
            [currentSubSectionIndex]?._id;

            setActiveStatus(courseSectionData?.[currentSectionIndex]?._id);
            setVideoBarActive(activeSubSectionId);

        })()
    },[courseSectionData, courseEntireData, location.pathname])

  return (
    <>
      <div className="flex h-[calc(100vh-3.5rem)] w-80 max-w-87.5 flex-col 
      border-r border-r-richblack-700 bg-richblack-800">
        {/* {for button and heading} */}
        <div className="mx-5 flex flex-col items-start justify-between gap-2 gap-y-4 
        border-b border-b-richblack-600 py-5 text-lg font-bold text-richblack-25">
            {/* for buttons */}
            <div className="flex w-full items-center justify-between">
                <div
                    onClick={() =>{
                        navigate("/dashboard/enrolled-courses")
                    }}
                    className="flex h-8.75 w-8.75 items-center justify-center rounded-full
                    bg-richblack-100 p-1 text-richblack-700 hover:scale-90"
                    title="Back"
                >
                    <IoIosArrowBack size={30} />
                </div>

                <div>
                    <IconBtn
                        text="Add Review"
                        onclick={() => setReviewModal(true)}
                        customClasses="ml-auto"
                    />
                </div>
            </div>

            {/* for heading or title */}
            <div className="flex flex-col">
                <p>{courseEntireData?.courseName}</p>
                <p className="text-sm font-semibold text-richblack-500">
                    {completedLectures?.length} / {totalNoOfLectures}
                </p>
            </div>
        </div>

        {/* for section and sub-section */}
        <div className="h-[calc(100vh-5rem)] overflow-y-auto">
            {
                courseSectionData.map((course, index) => (
                    <div
                        className="mt-2 cursor-pointer text-sm text-richblack-5"
                        onClick={() => setActiveStatus(course?._id)}
                        key={index}
                    >
                        {/* {section} */}
                        <div className="flex flex-row justify-between bg-richblack-600 px-5 py-4">
                            <div className="w-[70%] font-semibold">
                                {course?.sectionName}
                            </div>
                            {/* Hw - add arrow icon here and rotate it */}
                            <div className="flex items-center gap-3">
                            <span className="text-[12px] font-medium">
                                Lession {course?.subSection.length}
                            </span>
                            <span
                                className={`${
                                activeStatus === course?.sectionName
                                    ? "rotate-0"
                                    : "rotate-180"
                                } transition-all duration-500`}
                            >
                                <BsChevronDown />
                            </span>
                            </div>
                        </div>

                        {/* {sub-sections} */}
                        <div>
                            {
                                activeStatus === course?._id && (
                                    <div className="transition-[height] duration-500 ease-in-out">
                                        {
                                            course.subSection.map((topic, index) => (
                                                <div className={`flex gap-3 px-5 py-2 ${
                                                    videobarActive === topic._id 
                                                    ? "bg-yellow-300 font-semibold text-richblack-800"
                                                    : "hover:bg-richblack-900"
                                                }`}
                                                key={index}
                                                onClick={() => {
                                                    navigate(
                                                        `/view-course/${courseEntireData?._id}/section/${course?._id}/sub-section/${topic?._id}`
                                                    )
                                                    setVideoBarActive(topic?._id);
                                                }}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={completedLectures.includes(topic?._id)}
                                                        onChange={() => {}}
                                                    />
                                                    <span>
                                                        {topic.title}
                                                    </span>
                                                </div>
                                            ))
                                        }
                                    </div>
                                )
                            }
                        </div>

                    </div>
                ))
            }
        </div>
      </div>
    </>
  )
}

export default VideoDetailsSidebar
