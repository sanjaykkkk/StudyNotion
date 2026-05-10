import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getUserEnrolledCourses } from "../../../services/operations/profileAPI";
import { formatDate } from "../../../services/formatDate";

const PurchaseHistory = () => {
  const { token } = useSelector((state) => state.auth);
  const [courses, setCourses] = useState(null);

  const loadCourses = async () => {
    try {
      const response = await getUserEnrolledCourses(token);
      setCourses(response);
    } catch (error) {
      console.log("Unable to fetch purchase history", error);
    }
  };

  useEffect(() => {
    if (token) {
      loadCourses();
    }
  }, [token]);

  return (
    <div className="mx-auto w-11/12 max-w-250 py-10">
      <div className="text-3xl text-richblack-50">Purchase History</div>
      {!courses ? (
        <div className="grid min-h-[calc(100vh-3.5rem)] place-items-center">
          Loading...
        </div>
      ) : !courses.length ? (
        <p className="grid h-[10vh] w-full place-content-center text-richblack-5">
          No purchases found yet.
        </p>
      ) : (
        <div className="my-8 text-richblack-5">
          <div className="flex rounded-t-lg bg-richblack-500">
            <p className="w-[45%] px-5 py-3">Course</p>
            <p className="w-1/5 px-2 py-3">Price</p>
            <p className="flex-1 px-2 py-3">Purchased On</p>
            <p className="w-1/6 px-2 py-3">Status</p>
          </div>
          {courses.map((course, index, arr) => {
            const purchaseDate = course?.enrolledAt || course?.createdAt;
            return (
              <div
                className={`flex items-center border border-richblack-700 ${
                  index === arr.length - 1 ? "rounded-b-lg" : "rounded-none"
                }`}
                key={course._id || index}
              >
                <div className="flex w-[45%] items-center gap-4 px-5 py-3">
                  <img
                    src={course.thumbnail}
                    alt="course thumbnail"
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="flex max-w-xs flex-col gap-2">
                    <p className="font-semibold">{course.courseName}</p>
                    <p className="text-xs text-richblack-300">
                      {course.courseDescription}
                    </p>
                  </div>
                </div>
                <div className="w-1/5 px-2 py-3">Rs. {course?.price}</div>
                <div className="flex-1 px-2 py-3">
                  {purchaseDate ? formatDate(purchaseDate) : "-"}
                </div>
                <div className="w-1/6 px-2 py-3 text-caribbeangreen-100">
                  Paid
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PurchaseHistory;
