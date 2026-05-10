import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import HighlightText from '../components/core/HomePage/HighlightText'
import CTAButton from '../components/core/HomePage/Button'
import Banner from "../assets/Images/banner.mp4"
import CodeBlock from '../components/core/HomePage/CodeBlocks'
import TimelineSection from '../components/core/HomePage/TimelineSection'
import LearningLanguageSection from '../components/core/HomePage/LearningLanguageSection'
import InstructorSection from '../components/core/HomePage/InstructorSection'
import Footer from '../components/common/Footer'
import ExploreMore from '../components/core/HomePage/ExploreMore'
import ReviewSlider from '../components/common/ReviewSlider'


const Home = () => {
  return (
    <div>
      {/* Section 1 */}
      <div className='relative mx-auto flex flex-col w-11/12 items-center 
      text-white justify-between max-w-maxContent'>
        
        <Link to={"/signup"} >
            <div className='group mt-16 p-1 mx-auto rounded-full font-bold bg-richblack-800 text-richblack-200
            transition-all duration-200 hover:scale-95 w-fit'>
                <div className='flex flex-row items-center gap-2 rounded-full py-1.5 px-10
                transition-all duration-200 group-hover:bg-richblack-900'>
                    <p>Become an Instructor</p>
                    <FaArrowRight />
                </div>
            </div>
        </Link>

        <div className='text-center mt-8 text-4xl font-semibold'>
          Empower Your Future with 
          <HighlightText text={"Coding Skills"} />
        </div>

        <div className='w-[90%] text-center text-lg font-bold text-richblack-300 mt-4'>
            With our online coding courses, you can learn at your own pace, from anywhere in the world,
            and get access to a wealth of resources, including hands-on projects, quizzes, and personalized 
            feedback from instructors.
        </div>

        <div className='flex flex-row gap-7 mt-8'>
            <CTAButton active = {true} linkto = {"/signup"}>
                Learn More
            </CTAButton>

            <CTAButton active={false} linkto = {"/login"}>
                Book a Demo
            </CTAButton>
        </div>

                <div className='mx-3 my-12 w-full max-w-4xl rounded-xl border border-richblack-700 bg-richblack-800 p-2 
                shadow-[0_18px_40px_rgba(59,130,246,0.25),0_8px_20px_rgba(34,211,238,0.22)]'>
                    <video muted loop autoPlay className="w-full rounded-lg">
            <source src={Banner} type="video/mp4" />
          </video>
        </div>

        {/* Code Section 1 */}
        <div>
            <CodeBlock position={"lg:flex-row"}
            heading={
                <div className='text-2xl font-semibold lg:text-4xl sm:w-full'>
                    Unlock Your{" "}
                    <HighlightText text={"coding potential"} />{" "}
                    with Our online courses
                </div>
            }
            subheading={
              "Our courses are designed and taught by industry experts who have years of experience in"
            }
            ctabtn1={
                {
                    btnText: "try it yourself",
                    linkto: "/signup",
                    active: true
                }
            }
            ctabtn2={
                {
                    btnText: "learn more",
                    linkto: "/login",
                    active: false
                }
            }
           codeblock={
                `<!DOCTYPE html>\n <html lang="en">\n<head>\n<title>This is myPage</title>\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav> <a href="/one">One</a> <a href="/two">Two</a> <a href="/three">Three</a>\n</nav>\n</body>`
            }
            codeColor={"text-yellow-25"}
            backgroundGradient={"grad"}
            
        />
        </div>

        {/* Code Section 2*/}
        <div>
            <CodeBlock position={"lg:flex-row-reverse"}
            heading={
                <div className='text-4xl font-semibold'>
                    Unlock your
                    <HighlightText text={"coding potential"} />{" "}
                    with Our online courses
                </div>
            }
            subheading={
              "Our courses are designed and taught by industry experts who have years of experience in coding and are passionate about sharing their knowledge with you."
            }
            ctabtn1={
                {
                    btnText: "try it yourself",
                    linkto: "/signup",
                    active: true
                }
            }
            ctabtn2={
                {
                    btnText: "learn more",
                    linkto: "/login",
                    active: false
                }
            }
            codeblock={
                `<!DOCTYPE html>\n <html lang="en">\n<head>\n<title>This is myPage</title>\n</head>\n<body>\n<h1><a href="/">Header</a></h1>\n<nav> <a href="/one">One</a> <a href="/two">Two</a> <a href="/three">Three</a>\n</nav>\n</body>`
            }
            codeColor={"text-yellow-25"}
            backgroundGradient={"grad2"}
        />
        </div>

        <ExploreMore/>

      </div>

      {/* Section 2 */}
      <div className='bg-pure-greys-5 text-richblack-700'>
        <div className='homepage_bg h-80'>

            <div className='w-11/12 max-w-maxContent flex flex-col items-center justify-between gap-5 mx-auto'>
                <div className='h-37.5 '></div>

                <div className='flex flex-row gap-7 text-white'>
                    <CTAButton active={true} linkto={"/signup"}>
                        <div className='flex gap-3 items-center'>
                            Explore Full Catalog
                            <FaArrowRight/>
                        </div>
                    </CTAButton>
                    <CTAButton active={false} linkto={"/signup"}>
                        Learn More
                    </CTAButton>
                </div>

            </div>

        </div>

        <div className='mx-auto w-11/12 max-w-maxContent flex flex-col items-center justify-between gap-7'>
            <div className='flex flex-row gap-5 mb-10 mt-23.75'>
                <div className='text-4xl font-semibold w-[45%]'>
                    Get the Skills you need for a
                    <HighlightText text={"Job that is in demand"} />
                </div>

                <div className='flex flex-col gap-10 w-[40%] items-start'>
                    <div className='text-[16px]'>
                        The modern StudyNotion is the dictates its own terms. 
                        Today, to be a competitive specialist requires more than
                        professional skills. 
                    </div>
                    <CTAButton active={true} linkto={"/signup"}>
                        <div>
                            Learn More
                        </div>
                    </CTAButton>
                </div>
            </div>
            
            <TimelineSection />

            <LearningLanguageSection />


        </div>

      </div>


      {/* Section 3 */}
      <div className='w-11/12 mx-auto max-w-maxContent flex flex-col items-center justify-between
      gap-8 first-letter bg-richblack-900 text-white'>

        <InstructorSection />

        <h2 className="text-center text-4xl font-semibold mt-10">Reviews from other learners</h2>
        {/* Reviews Slider */}
        <div className='w-full'>
            <ReviewSlider />
        </div>
        
      </div>


      {/* Footer */}
      <Footer />

    </div>
  )
}

export default Home
