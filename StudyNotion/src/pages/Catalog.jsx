import { useEffect } from 'react'
import Footer from '../components/common/Footer'
import CourseSlider from '../components/core/Catalog/CourseSlider'
import Course_Card from '../components/core/Catalog/Course_Card'
import { GetAvgRating } from '../utils/avgRating'
import { categories } from '../services/apis';
import { apiConnector } from '../services/apiconnector';
import { getCatalogPageData } from '../services/operations/pageAndComponentData';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Error from './Error';

const Catalog = () => {
    
    const { loading } = useSelector((state) => state.profile);
    const { catalogName } = useParams();
    const [catalogPageData, setCatalogPageData] = useState(null);
    const [categoryId, setCategoryId] = useState("");
    const [active, setActive] = useState(1);

    //Fetch all categories
    useEffect(() => {
        const getCategories = async() => {
            const res = await apiConnector(
                "GET",
                categories.CATEGORIES_API
            );

            const category_id = 
            res?.data?.data?.filter((ct) => ct.name.split(" ").join("-").toLowerCase() === catalogName)[0]._id;
            setCategoryId(category_id);
        }
        getCategories();
    },[catalogName]);

    useEffect(() => {
        const getCategoryDetails = async() => {
            try{
                const res = await getCatalogPageData(categoryId);
                setCatalogPageData(res);
            }
            catch(error){
                console.log(error);
            }
        }
        if(categoryId){
            getCategoryDetails();
        }
    }, [categoryId]);

    if(loading || !catalogPageData){
        return (
            <div className='grid min-h-[calc(100vh-3.5rem)] place-items-center'>
                <div>Loading...</div>
            </div>
        )
    }
    if(!loading && !catalogPageData.success){
        return <Error/>
    }

    const selectedCourses = catalogPageData?.data?.selectedCategory?.courses ?? [];
    const sortedBySalesAndRating = [...selectedCourses].sort((a, b) => {
        const soldDiff = (b?.sold || 0) - (a?.sold || 0);
        if (soldDiff !== 0) return soldDiff;
        return GetAvgRating(b?.ratingAndReviews) - GetAvgRating(a?.ratingAndReviews);
    });

    const newCourses = [...selectedCourses].sort((a, b) => {
        return new Date(b?.createdAt || 0) - new Date(a?.createdAt || 0);
    });

    const minRating = 4.0;
    const topRatedSelling = sortedBySalesAndRating.filter(
        (course) => GetAvgRating(course?.ratingAndReviews) >= minRating
    );
    const topCourses = (topRatedSelling.length >= 3 ? topRatedSelling : sortedBySalesAndRating).slice(0, 3);

  return (
    <div className='box-content bg-richblack-900 px-4'>
        <div className='mx-auto flex min-h-65 max-w-maxContentTab flex-col
        justify-center gap-4 lg:max-w-maxContent'>
            <p className='text-sm text-richblack-300'>
                {`Home / Catalog /`}
                <span className='text-yellow-300'>
                    {catalogPageData?.data?.selectedCategory?.name}
                </span>
            </p>
            <p className='text-3xl text-richblack-5'>
                {catalogPageData?.data?.selectedCategory?.name}
            </p>
            <p className='text-richblack-300 max-w-217.5'>
                {catalogPageData?.data?.selectedCategory?.description}
            </p>
        </div>

        <div>
            {/* section 1 */}
            <div className='mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent'>
                <div className='section_heading text-3xl font-bold text-white'>
                    Courses to get you started
                </div>
                <div className='flex my-4 border-b border-b-richblack-600 text-sm'>
                    <p
                        className={`px-4 py-2 ${
                            active === 1 ? 
                            "border-b border-b-yellow-300 text-yellow-300" : 
                            "text-richblack-50"
                        } cursor-pointer`}
                        onClick={() => setActive(1)}
                    >
                        Most Popular
                    </p>
                    <p
                        className={`px-4 py-2 ${
                            active === 2 ? 
                            "border-b border-b-yellow-300 text-yellow-300" : 
                            "text-richblack-50"
                        } cursor-pointer`}
                        onClick={() => setActive(2)}
                    >
                        New
                    </p>
                </div>
                <div>
                    <CourseSlider Courses={active === 1 ? selectedCourses : newCourses} />
                </div>
            </div>

            {/* section 2 */}
            <div className='mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent'>
                <div className='section_heading text-3xl font-bold text-white'>
                    Top Courses in {catalogPageData?.data?.selectedCategory?.name}
                </div>
                <div className='py-8'>
                    <CourseSlider Courses={topCourses} />
                </div>
            </div>

            {/* section 3 */}
            <div className='mx-auto box-content w-full max-w-maxContentTab px-4 py-12 lg:max-w-maxContent'>
                <div className='section_heading text-3xl font-bold text-white'>
                    Frequently Bought
                </div>
                <div className='py-8'>
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                        {
                            catalogPageData?.data?.mostSellingCourses?.slice(0,4)
                            .map((course, index) => (
                                <Course_Card key={index} course={course} Height={"h-62.5"} />
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>

        <Footer/>
    </div>
  )
}

export default Catalog
