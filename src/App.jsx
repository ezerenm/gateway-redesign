import { useState } from 'react'
import './App.css'
import { studentAppTileNames } from './data.js'
// pulls the tile list in from data.js
import MyCourses from './MyCourses.jsx'
import Announcements from './Announcements.jsx'
import AnnouncementArchivePage from './AnnouncementsArchivePage.jsx'

function App() {

  const [currentPageName, setCurrentPageName] = useState('landing')
  // 'landing' shows the home page, 'archive' shows the announcement archive

  function openArchivePage() {
    setCurrentPageName('archive')
  }

 function goBackToLandingPage() {
    setCurrentPageName('landing')
  }
  

  const studentAppTileButtons = []
  // Build one tile button for each app name using a plain for loop

  for (let tileIndex = 0; tileIndex < studentAppTileNames.length; tileIndex++) {
    // taking the app name at this position in the list

    const currentAppName = studentAppTileNames[tileIndex]

    studentAppTileButtons.push(
      <button className="studentAppTile" key={currentAppName}>
        {currentAppName}
      </button>
    )
  }

  const topHeaderElement = (
    <header className="topHeaderBar">
      <div className="headerTitleGroup">
        <p className="universityNameText">San Francisco State University</p>
        <h1 className="gatewayTitleText">Gateway</h1>
      </div>
      <div className="profileCircleButton"></div>
    </header>
  )
  // the header looks the same on every page

  if (currentPageName === 'archive') {
    return (
      <div className="pageWrapper">
        {topHeaderElement}
        <AnnouncementArchivePage onBackClick={goBackToLandingPage} />
      </div>
    )
  }
  // if we're on the archive, show it and stop here

  return (
    <div className="pageWrapper">

      {topHeaderElement}

      {/* EVERYTHING UNDER THE HEADER: left column + right sidebar */}
      <div className="pageBodyLayout">

        {/* LEFT: three rows stacked on top of each other */}
        <main className="mainContentColumn">

          {/* Row 1: Student Center, Announcements, What's happening */}
          <div className="topWidgetRow">
            <a
              className="widgetBox studentCenterBox"
              href="https://cmsweb.sfsu.edu/psp/CSFPRDS/EMPLOYEE/SA/c/SA_LEARNER_SERVICES.SSS_STUDENT_CENTER.GBL?gsmobile=0"
            >
              <h2 className="studentCenterLabel">Student Center</h2>
            </a>
                <Announcements onArchiveClick={openArchivePage} />
            <section className="widgetBox happeningAtSfStateBox">
              <h2 className="widgetTitle">What's happening at SF State</h2>
            </section>
          </div>

          {/* Row 2: the 13 app tiles we built with the for loop above */}
          <div className="studentAppsRow">
            {studentAppTileButtons}
          </div>

          {/* Row 3: Advising panel on the left and My Courses takes up the rest */}
          <div className="bottomWidgetRow">
            <section className="widgetBox advisingBox">
              <h2 className="widgetTitle">Advising & Resources</h2>
            </section>

            <MyCourses />

          </div>

        </main>

        {/* RIGHT: To Do List on top, Finances on the bottom */}
        <aside className="rightSidebarColumn">
          <section className="widgetBox toDoListBox">
            <h2 className="widgetTitle">To Do List</h2>
          </section>
          <section className="widgetBox financesBox">
            <h2 className="widgetTitle">Finances</h2>
          </section>
        </aside>

      </div>
    </div>
  )
}

export default App