import { FaArrowRight } from 'react-icons/fa'
import CTAButton from './Button'
import { TypeAnimation } from 'react-type-animation'


const CodeBlocks = ({
    position, heading, subheading, ctabtn1, ctabtn2, codeblock, backgroundGradient, codeColor
}) => {
  return (
    <div className={`flex ${position} my-20 justify-between gap-10 `}>
        
        {/* Section 1 */}
        <div className='w-[50%] flex flex-col gap-8'>
            {heading}
            <div className="text-richblack-300 font-bold ">
                {subheading}
            </div>

            <div className='flex flex-row gap-7'>
                <CTAButton active={ctabtn1.active} linkto={ctabtn1.linkto}>
                    <div className='flex gap-2 items-center'>
                        {ctabtn1.btnText}
                        <FaArrowRight/>
                    </div>
                </CTAButton>

                <CTAButton active={ctabtn2.active} linkto={ctabtn2.linkto}>
                        {ctabtn2.btnText}
                </CTAButton>
            </div>

        </div>

        {/* Section 2 */}
        <div className="h-fit w-full rounded-lg border border-richblack-700 bg-richblack-800 p-3 text-[10px] shadow-[0_18px_40px_rgba(59,130,246,0.25),0_8px_20px_rgba(34,211,238,0.22)] lg:w-96">
            <div className="flex flex-row">
                <div className="text-center flex flex-col w-[10%] text-richblack-400 font-inter font-bold">
                    <p>1</p>
                    <p>2</p>
                    <p>3</p>
                    <p>4</p>
                    <p>5</p>
                    <p>6</p>
                    <p>7</p>
                    <p>8</p>
                    <p>9</p>
                    <p>10</p>
                    <p>11</p>
                </div>

                <div className={`w-[90%] flex flex-col gap-2 font-bold font-mono 
                    ${codeColor} pr-2`}>
                    <TypeAnimation
                    sequence={[codeblock, 2000,""]}
                    repeat={Infinity}
                    cursor={true}
                    style={
                        {
                            whiteSpace: "pre-line",
                            display:'block'
                        }
                    }
                    omitDeletionAnimation = {true}
                    />
                </div>
            </div>
        </div>


    </div>
  )
}

export default CodeBlocks
