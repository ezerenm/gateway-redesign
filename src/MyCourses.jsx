import { useState } from 'react'
import { coursesByDay } from './data.js'
import './MyCourses.css'

const weekdayNameList = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
// the order the day tabs show up in

function MyCourses() {

  const [selectedDayName, setSelectedDayName] = useState('Monday')
  // which tab is picked right now, starts Monday

  const dayTabButtons = []

  for (let dayIndex = 0; dayIndex < weekdayNameList.length; dayIndex++) {

    const currentDayName = weekdayNameList[dayIndex]

    let dayTabClassName = 'dayTabButton'

    if (currentDayName === selectedDayName) {
      dayTabClassName = 'dayTabButton selectedDayTab'
    }
    // only the picked day gets the gold style

    dayTabButtons.push(
      <button
        className={dayTabClassName}
        key={currentDayName}
        onClick={() => setSelectedDayName(currentDayName)}
      >
        {currentDayName}
      </button>
    )
    // clicking a tab saves its day name
    // react redraws after
  }

  const coursesForSelectedDay = coursesByDay[selectedDayName]
  // takes that exact day's list from data.js

  const courseRowElements = []

  for (let courseIndex = 0; courseIndex < coursesForSelectedDay.length; courseIndex++) {

    const currentCourse = coursesForSelectedDay[courseIndex]

    courseRowElements.push(
      <div className="courseRow" key={currentCourse.courseCode}>
        <div className="courseTimeColumn">
          <p className="courseStartTime">{currentCourse.startTime}</p>
          <p className="courseEndTime">{currentCourse.endTime}</p>
        </div>
        <div className="courseInfoColumn">
          <p className="courseCodeText">{currentCourse.courseCode}</p>
          <p className="courseLocationText">{currentCourse.buildingName} · {currentCourse.professorName}</p>
        </div>
      </div>
    )
  }

  if (courseRowElements.length === 0) {
    courseRowElements.push(
      <p className="noClassesMessage" key="noClassesMessage">
        No classes on {selectedDayName}. Enjoy your day off!
      </p>
    )
  }
  // Friday is empty in data.js, so this message shows instead

  return (

    <section className="widgetBox myCoursesBox">

      <div className="myCoursesHeaderRow">
        <h2 className="widgetTitle myCoursesTitle">My Courses</h2>
        <a
          className="fullScheduleButton"
          href="https://cmsweb.sfsu.edu/psp/CSFPRDS/EMPLOYEE/SA/c/SA_LEARNER_SERVICES.SSS_STUDENT_CENTER.GBL?gsmobile=0"
          target="_blank"
          rel="noopener noreferrer"
        >
            Full Weekly Schedule ›
        </a>

      </div>

      <div className="dayTabRow">
        {dayTabButtons}
      </div>

      <div className="courseListArea">
        {courseRowElements}
      </div>

    </section>

  )

}

export default MyCourses