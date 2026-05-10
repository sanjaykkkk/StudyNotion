import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import Course_Card from './Course_Card';
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FreeMode, Pagination, Autoplay, Navigation } from "swiper/modules";

const CourseSlider = ({ Courses }) => {
    const hasCourses = Courses?.length > 0;
    const slidesToRender = hasCourses && Courses.length <= 3
        ? [...Courses, ...Courses]
        : Courses;
  return (
    <>
        {
            hasCourses ? (
                <Swiper
                    slidesPerView={1}
                    spaceBetween={25}
                    loop={true}
                    freeMode={true}
                    pagination={{ clickable: true }}
                    modules={[FreeMode, Pagination, Autoplay, Navigation]}
                    className="max-h-120"
                    style={{
                        "--swiper-theme-color": "blue",
                        "--swiper-pagination-bullet-inactive-color": "white",
                        "--swiper-pagination-bullet-inactive-opacity": "0.6"
                    }}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                    }}
                    navigation={true}
                    breakpoints={{
                        1024: {
                            slidesPerView: 3
                        }
                    }}
                >
                    {
                        slidesToRender?.map((course, index) => (
                            <SwiperSlide key={index}>
                                <Course_Card course={course} Height={"h-62.5"} />
                            </SwiperSlide>
                        ))
                    }
                </Swiper>
            ) : (
                <p className='text-xl text-richblack-5'>No Course Found</p>
            )
        }
    </>
  )
}

export default CourseSlider
