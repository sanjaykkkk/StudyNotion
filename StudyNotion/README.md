
# StudyNotion

Full-stack learning platform with a React + Vite frontend and an Express + MongoDB backend. Students can browse and enroll in courses, track progress, and leave reviews; instructors can build and manage courses; admins can manage categories.

## What this project delivers

### Core user experience

- **Student journeys**: sign up, verify email with OTP, log in, reset password, browse catalog, view course details, enroll, track progress, and submit ratings/reviews.
- **Instructor workflows**: create/edit/delete courses, build sections and sub-sections, upload video content, and view instructor dashboard stats.
- **Profile management**: update profile fields, upload display picture, and delete account.
- **Category discovery**: browse categories and explore category-specific course listings.

### Platform features

- **Role-based access** for students, instructors, and admins.
- **Media handling** via Cloudinary for images and videos.
- **Email flows** for OTP signup and password reset.
- **Progress tracking** at the lecture (sub-section) level.

## Tech stack

- **Frontend**: React 19, Vite 7, Redux Toolkit, React Router, Tailwind CSS.
- **Backend**: Express 5, MongoDB (Mongoose), JWT auth, Cloudinary, Nodemailer.

## Frontend setup

### Prerequisites

- Node.js 18+ and npm.

### Install dependencies

```bash
npm install
```

### Run the frontend only

```bash
npm run client
```

Frontend runs at `http://localhost:5173` by default.

### Run full stack (frontend + backend)

```bash
npm run dev
```

## Backend setup (API)

### Install backend dependencies

```bash
cd server
npm install
```

### Configure environment variables

Create `server/.env` and set at least:

```bash
MONGODB_URL=
JWT_SECRET=

# Cloudinary
CLOUD_NAME=
API_KEY=
API_SECRET=
FOLDER_NAME=

# Razorpay (if payments are enabled later)
RAZORPAY_KEY=
RAZORPAY_SECRET=

# Email (OTP + password reset)
MAIL_HOST=
MAIL_PORT=587
MAIL_USER=
MAIL_PASS=
```

### Run the backend

```bash
cd server
npm run dev
```

Backend runs at `http://localhost:4000` by default.

## Frontend dependencies (what they do)

### Runtime dependencies

| Package | Purpose |
| --- | --- |
| `@ramonak/react-progress-bar` | Progress bar UI for course completion and dashboards. |
| `@reduxjs/toolkit` | Simplified Redux store setup and state management. |
| `@tailwindcss/vite` | Tailwind CSS integration for Vite. |
| `axios` | HTTP client for API requests. |
| `react` | Core React library for UI. |
| `react-dom` | React DOM renderer. |
| `react-dropzone` | File drag-and-drop for uploads. |
| `react-hook-form` | Form state management and validation. |
| `react-hot-toast` | Toast notifications. |
| `react-icons` | Icon library. |
| `react-native-toast-message` | Toasts used by some UI components. |
| `react-otp-input` | OTP input UI for email verification. |
| `react-rating-stars-component` | Star rating UI for reviews. |
| `react-redux` | React bindings for Redux. |
| `react-router-dom` | Client-side routing. |
| `react-toastify` | Alternative toast notifications in some flows. |
| `react-type-animation` | Typewriter-style text animation. |
| `tailwindcss` | Utility-first CSS framework. |
| `video-react` | Video player components for course content. |

### Dev dependencies

| Package | Purpose |
| --- | --- |
| `@eslint/js` | ESLint core rules. |
| `@types/react` | TypeScript types for React (IDE support). |
| `@types/react-dom` | TypeScript types for React DOM (IDE support). |
| `@vitejs/plugin-react` | React fast refresh and JSX support for Vite. |
| `concurrently` | Run frontend and backend dev servers together. |
| `eslint` | Linting. |
| `eslint-plugin-react-hooks` | Rules for React hooks. |
| `eslint-plugin-react-refresh` | React refresh linting. |
| `globals` | Shared globals for ESLint. |
| `vite` | Frontend dev server and build tool. |

## Backend dependencies (what they do)

| Package | Purpose |
| --- | --- |
| `bcrypt` / `bcryptjs` | Password hashing and verification. |
| `cloudinary` | Media upload and delivery. |
| `cookie-parser` | Read auth tokens from cookies. |
| `cors` | Cross-origin request handling. |
| `crypto-random-string` | Secure random tokens (used in OTP logic). |
| `dotenv` | Environment variable loading. |
| `express` | HTTP server and routing. |
| `express-fileupload` | File uploads (images/videos). |
| `jsonwebtoken` | JWT creation and verification. |
| `mongoose` | MongoDB object modeling. |
| `node-schedule` | Task scheduling (future use). |
| `nodemailer` | Email delivery (OTP and password reset). |
| `nodemon` | Backend auto-reload in dev. |
| `otp-generator` | OTP code generation. |
| `razorpay` | Payment provider SDK (future use). |

## API overview

Base URL: `http://localhost:4000/api/v1`

Authentication uses JWT. Protected routes expect a valid token via cookie `token`, request body `token`, or `Authorization: Bearer <token>` header.

### Auth APIs (`/auth`)

- **POST** `/auth/send-otp` — Send OTP to email for signup verification.
- **POST** `/auth/signup` — Register user with OTP validation (creates profile). Required: `firstName`, `lastName`, `email`, `password`, `confirmPassword`, `otp`.
- **POST** `/auth/login` — Login with email/password. Returns JWT and sets cookie.
- **POST** `/auth/change-password` — Change password (auth required). Required: `oldPassword`, `newPassword`, `confirmNewPassword`.
- **POST** `/auth/reset-password-token` — Send password reset link by email.
- **POST** `/auth/reset-password` — Reset password using token. Required: `password`, `confirmPassword`, `token`.

### Profile APIs (`/profile`)

- **PUT** `/profile/updateProfile` — Update user profile fields (auth required). Required: `contactNumber`, `gender`.
- **DELETE** `/profile/deleteProfile` — Delete user profile and account (auth required).
- **GET** `/profile/getUserDetails` — Fetch user and profile details (auth required).
- **PUT** `/profile/updateDisplayPicture` — Upload and update display picture (auth required).
- **GET** `/profile/getEnrolledCourses` — List enrolled courses with progress (auth required).
- **GET** `/profile/instructorDashboard` — Instructor course stats (auth + instructor).

### Course APIs (`/course`)

- **POST** `/course/createCourse` — Create new course (auth + instructor). Requires course fields and `thumbnail` file.
- **POST** `/course/editCourse` — Edit course fields (auth + instructor). Supports thumbnail update.
- **POST** `/course/deleteCourse` — Delete course and cleanup sections/subsections (auth + instructor).
- **GET** `/course/getInstructorCourses` — List instructor courses (auth + instructor).
- **GET** `/course/getFullCourseDetails` — Full course details for enrolled user (auth). Query: `courseId`.
- **GET** `/course/getAllCourses` — List all published courses (public).
- **POST** `/course/getCourseDetails` — Course details for public view (body: `courseId`).

### Section APIs (`/course`)

- **POST** `/course/addSection` — Add section to course (auth + instructor). Required: `sectionName`, `courseId`.
- **POST** `/course/updateSection` — Rename section (auth + instructor). Required: `sectionName`, `sectionId`.
- **POST** `/course/deleteSection` — Delete section (auth + instructor). Required: `sectionId`.

### Sub-section APIs (`/course`)

- **POST** `/course/addSubSection` — Create sub-section with video upload (auth + instructor).
- **POST** `/course/updateSubSection` — Update sub-section fields and optional video (auth + instructor).
- **POST** `/course/deleteSubSection` — Delete sub-section and detach from section (auth + instructor).

### Category APIs (`/course`)

- **POST** `/course/createCategory` — Create category (auth + admin).
- **GET** `/course/showAllCategories` — List all categories (public).
- **POST** `/course/getCategoryPageDetails` — Category page data with course lists (public).

### Ratings & Reviews APIs (`/course`)

- **POST** `/course/createRating` — Add rating and review (auth + student, must be enrolled).
- **GET** `/course/getAverageRating` — Average rating for course.
- **GET** `/course/getReviews` — List all reviews.

### Progress APIs (`/course`)

- **POST** `/course/updateCourseProgress` — Mark sub-section as completed (auth + student).

### Payments APIs (`/payment`)

- **GET** `/payment/health` — Payments route health check.

## Scripts

```bash
# Frontend only
npm run client

# Backend only
npm run server

# Full stack (frontend + backend)
npm run dev

# Build frontend
npm run build
```
