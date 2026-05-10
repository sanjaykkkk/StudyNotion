import React from 'react'
import { useState } from 'react';
import { Chart, registerables } from 'chart.js';
import { Pie } from 'react-chartjs-2';

Chart.register(...registerables);

const InstructorChart = ({ courses = [] }) => {

    const [currChart, setCurrChart] = useState("students");

    //function to generate random color for the chart
    const getRandomColors = (numColors) => {
        const colors = [];
        for (let i = 0; i < numColors; i++) {
            const color = `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)},
             ${Math.floor(Math.random() * 256)})`;
            colors.push(color);
        }
        return colors;
    };

    //create data for the chart displaying student info

    const chartDataForStudents = {
        labels:courses.map((course) => course.courseName),
        datasets: [
            {
                data:courses.map((course) => course.totalStudentsEnrolled),
                backgroundColor: getRandomColors(courses.length),
            }
        ]
    }

    //create data for the chart displaying income info

    const chartDataForIncome = {
        labels:courses.map((course) => course.courseName),
        datasets: [
            {
                data:courses.map((course) => course.totalAmountGenerated),
                backgroundColor: getRandomColors(courses.length),
            }
        ]
    }

    //options for the chart
    const options = {
        maintainAspectRatio: false,
    }

  return (
    <div className='flex flex-1 flex-col rounded-md gap-y-4 bg-richblack-800 p-6 w-full h-full'>
        <div className='relative mx-auto aspect-square'>
            <Pie
                data={currChart === "students" ? chartDataForStudents : chartDataForIncome}
                options={options}
            />
        </div>
    </div>
  )
}

export default InstructorChart
