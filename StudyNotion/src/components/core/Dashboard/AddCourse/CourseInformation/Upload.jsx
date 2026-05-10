import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { useDropzone } from "react-dropzone";
import { FiUploadCloud } from "react-icons/fi";
import ReactPlayer from "react-player";


export default function Upload({
    name,
    label,
    register,
    setValue,
    errors,
    video = false,
    viewData = null,
    editData = null,
}) {
    const { course } = useSelector((state) => state.course);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewSource, setPreviewSource] = useState(
        viewData ? viewData : editData ? editData : ""
    )


    const inputRef = useRef(null);

    const onDrop = (acceptedFiles) => {
        const file = acceptedFiles[0];
        if (file) {
            previewFile(file);
            setSelectedFile(file);
            setValue(name, file, { shouldValidate: true });
        }
    }

    const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
        accept:!video ? 
        {"image/*": [".jpeg", ".jpg", ".png", ".webp"]}
        : {"video/*": [".mp4", ".mkv", ".avi", ".mov"]},
        onDrop,
    })

    const previewFile = (file) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onloadend = () => {
            setPreviewSource(reader.result);
        }
    }

    useEffect(() => {
        register(name, {required: true})
    }, [register])

    return (
        <div className="flex flex-col space-y-2">
            <label htmlFor={name} className="text-sm  text-richblack-700">
                {label} {!viewData && <sup className="text-pink-500">*</sup>}
            </label>
            <div
                className={`${isDragActive ? "bg-richblack-600" : "bg-richblack-700"}
                flex min-h-62.5 cursor-pointer items-center justify-center rounded-md border-2
                border-dotted border-richblack-500`}
            >
                {
                    previewSource ? (
                        <div>
                            {
                                !video ? (
                                    <img src={previewSource} alt="Preview" 
                                        className="h-full w-full object-cover rounded-md"
                                    />
                                ) : (
                                    <ReactPlayer
                                        url={previewSource}
                                        width="100%"
                                        height="100%"
                                        controls
                                    />
                                )
                            }
                            {
                                !viewData && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPreviewSource("");
                                            setSelectedFile(null);
                                            setValue(name, null);
                                        }}
                                        className="mt-3 text-richblack-400 underline"
                                    >
                                        Cancel
                                    </button>
                                )
                            }
                        </div>
                    ) : (
                        <div
                            className="flex w-full flex-col items-center p-6"
                            {...getRootProps()}
                        >
                            <input onClick={open} {...getInputProps()} ref={inputRef}/>
                            <div className="grid aspect-square w-14 place-items-center rounded-full bg-pure=greys-800">
                                <FiUploadCloud className="text-2xl text-yellow-400" />
                            </div>
                            <p className="mt-2 max-w-50 text-center text-sm text-richblack-200">
                                Drag and drop an {!video ? "image" : "video"}, or click to {" "}
                                <span className="font-semibold text-yellow-300">Browse</span> a file
                            </p>
                            <ul className="mt-10 flex list-disc justify-between space-x-12 text-center text-xs text-richblack-200">
                                <li>Aspect Ratio 16:9</li>
                                <li>Recommended Size 1024x576</li>
                            </ul>
                        </div>
                    )
                }

            </div>
            {
                errors[name] && (
                    <span className="ml-2 text-xs tracking-wide text-pink-200">
                        {label} is required
                    </span>
                )
            }
        </div>
    )

}