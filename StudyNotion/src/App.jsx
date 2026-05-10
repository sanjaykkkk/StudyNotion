import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Toaster } from 'react-hot-toast'
import "./App.css"
import Home from './pages/Home'
import Navbar from './components/common/Navbar'
import Signup from './pages/Signup'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import VerifyEmail from './pages/VerifyEmail'
import UpdatePassword from './pages/UpdatePassword'
import OpenRoute from './components/core/Auth/OpenRoute'
import { apiConnector } from './services/apiconnector'
import { profileEndpoints } from './services/apis'
import { setToken } from './slices/authSlice'
import { setUser } from './slices/profileSlice'
import About  from './pages/About'
import MyProfile from './components/core/Dashboard/MyProfile'
import Dashboard from './pages/Dashboard'
import PrivateRoute from './components/core/Auth/PrivateRoute'
import Error from './pages/Error'
import { ACCOUNT_TYPE } from './utils/constant'
import Cart from './components/core/Dashboard/Cart'
import EnrolledCourses from './components/core/Dashboard/EnrolledCourses'
import PurchaseHistory from './components/core/Dashboard/PurchaseHistory'
import Settings from './components/core/Dashboard/Settings'
import ContactUs from './pages/ContactUs.jsx' 
import AddCourse from './components/core/Dashboard/AddCourse'
import MyCourses from './components/core/Dashboard/MyCourses'
import EditCourse from './components/core/Dashboard/EditCourse/index.jsx'
import Catalog from './pages/Catalog'
import CourseDetails from './pages/CourseDetails'
import ViewCourse from './pages/ViewCourse'
import VideoDetails from './components/core/ViewCourse/VideoDetails'
import Instructor from './components/core/Dashboard/InstructorDashboard/Instructor'




function App() {
  const { user } = useSelector((state) => state.profile);
  const dispatch = useDispatch()
  const { token } = useSelector((state) => state.auth)

  useEffect(() => {
    const validateSession = async () => {
      try {
        const response = await apiConnector(
          "GET",
          profileEndpoints.GET_USER_DETAILS_API,
          null,
          { Authorization: `Bearer ${token}` }
        )

        const userDetails = response?.data?.userDetails
        if (!response?.data?.success || !userDetails) {
          throw new Error("Session invalid")
        }

        dispatch(setUser(userDetails))
      } catch (error) {
        const status = error?.response?.status
        if (status === 401 || status === 403) {
          dispatch(setToken(null))
          dispatch(setUser(null))
          localStorage.removeItem("token")
          localStorage.removeItem("user")
        }
      }
    }

    if (token && !user) {
      validateSession()
    }
  }, [token, user, dispatch])

  return (
    <div className="w-screen min-h-screen bg-richblack-900 flex flex-col
    ">
      <Toaster />
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='catalog/:catalogName' element={<Catalog/>}/>
        <Route path='courses/:courseId' element={<CourseDetails/>}/>


        <Route 
              path="signup"
              element={
                <OpenRoute>
                  <Signup/>
                </OpenRoute>
              }
            />
        <Route 
              path="login"
              element={
                <OpenRoute>
                  <Login/>
                </OpenRoute>
              }
            />

        <Route 
              path="forgot-password"
              element={
                <OpenRoute>
                  <ForgotPassword/>
                </OpenRoute>
              }
            />
        
        <Route 
              path="verify-email"
              element={
                <OpenRoute>
                  <VerifyEmail/>
                </OpenRoute>
              }
            />

        <Route 
              path="update-password/:id"
              element={
                <OpenRoute>
                  <UpdatePassword/>
                </OpenRoute>
              }
            />
        <Route path="/about" element={<About/>} />

        <Route path='/contact' element={<ContactUs/>}/>

        <Route 
            element={
              <PrivateRoute>
                <Dashboard/>
              </PrivateRoute>
            }
        >
          <Route path='/dashboard/my-profile' element={<MyProfile/>}/>
          <Route path='/dashboard/settings' element={<Settings/> }/>

          {
            user?.accountType === ACCOUNT_TYPE.STUDENT && (
                <>
                  <Route path='/dashboard/cart' element={<Cart/>}/>
                  <Route path='/dashboard/enrolled-courses' element={<EnrolledCourses/>}/>
                  <Route path='/dashboard/purchase-history' element={<PurchaseHistory/>}/>
                </>
            )
          }
          {
            user?.accountType === ACCOUNT_TYPE.INSTRUCTOR && (
                <>
                   <Route path='/dashboard/add-course' element={<AddCourse/>}/>
                   <Route path='/dashboard/my-courses' element={<MyCourses/>}/>
                   <Route path='/dashboard/edit-course/:courseId' element={<EditCourse/>}/>
                   <Route path='/dashboard/instructor' element={<Instructor/>}/>
                </>
            )
          }

        </Route>

        <Route element={
          <PrivateRoute>
            <ViewCourse/>
          </PrivateRoute>
        }>
          {
            user?.accountType === ACCOUNT_TYPE.STUDENT && (
              <>
                <Route path='view-course/:courseId/section/:sectionId/sub-section/:subSectionId' 
                  element={<VideoDetails/>}
                />
              </>
            )
          }
        </Route>


        <Route path='*' element={<Error/>}/>

      </Routes>
    </div>
  )
}


export default App
