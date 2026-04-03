import { useState } from "react";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const RequirementField = ({ name, label, register, errors, setValue, getValues }) => {
     
    const { editCourse, course } = useSelector((state) => state.course);
    const [requirement, setRequirement] = useState("");
    const [requirementList, setRequirementList] = useState([]);

    useEffect(() => {
        if(editCourse){
            setRequirementList(course?.instructions)
        }
        register(name, { required: true, validate: (value) => value.length > 0 });
    },[]);

    useEffect(() => {
        setValue(name, requirementList);
    }, [requirementList]);

    const handleAddRequirement = () => {
        if (requirement) {
            setRequirementList([...requirementList, requirement]);
            setRequirement("");
        }
    }

    const handleRemoveRequirement = (index) => {
        const updatedRequirementList = [...requirementList];
        updatedRequirementList.splice(index, 1);
        setRequirementList(updatedRequirementList);
    }

  return (
    <div className="flex flex-col space-y-2">
        <label htmlFor={name} className="text-richblack-5 text-sm">
            {label}<sup className="text-pink-500">*</sup>
        </label>
        <div className="flex flex-col items-start space-y-2">
            <input
                type="text"
                id={name}
                value={requirement}
                onChange={(e) => setRequirement(e.target.value)}
                className="w-full form-style"
            />
            <button
                type="button"
                onClick={handleAddRequirement}
                className="font-semibold text-yellow-300"
            >
                Add
            </button>
        </div>

        {
            requirementList.length > 0 && (
                <ul className="mt-2 list-inside list-disc">
                    {
                        requirementList.map((requirement, index) => (
                            <li key={index} className="flex items-center text-richblack-5">
                                <span>{requirement}</span>
                                <button
                                    type="button"
                                    onClick={() => handleRemoveRequirement(index)}
                                    className="text-xs text-pure-greys-300 ml-2"
                                >
                                    Clear
                                </button>
                            </li>
                        )
                    )}
                </ul>
            )
        }
        {
            errors[name] && (
                <span className="ml-2 text-xs text-pink-500 tracking-wide">
                    {label} is Required<sup>*</sup>
                </span>
            )
        }

    </div>
  )
}

export default RequirementField
