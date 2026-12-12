import { useState } from 'react'
import './App.css'
import { studentAppTileNames } from './data.js'
// pulls the tile list in from data.js
import MyCourses from './MyCourses.jsx'
import Announcements from './Announcements.jsx'
import AnnouncementsPage from './AnnouncementsPage.jsx'
import AnnouncementDetailPage from './AnnouncementDetailPage.jsx'

function App() {

  const [currentPageName, setCurrentPageName] = useState('landing')
  // 'landing', 'announcements', 'archive', or 'announcementDetail'

  const [selectedAnnouncementId, setSelectedAnnouncementId] = useState(null)
  // which announcement was clicked, so the detail page knows what to show

  function goToLandingPage() {
    setCurrentPageName('landing')
  }

  function goToCurrentAnnouncements() {
    setCurrentPageName('announcements')
  }

  function goToArchivedAnnouncements() {
    setCurrentPageName('archive')
  }

  function openAnnouncementDetail(clickedAnnouncementId) {
    setSelectedAnnouncementId(clickedAnnouncementId)
    setCurrentPageName('announcementDetail')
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

  if (currentPageName === 'announcements' || currentPageName === 'archive') {

    let isOnArchivePage = false
    let archiveToggleFunction = goToArchivedAnnouncements

    if (currentPageName === 'archive') {
      isOnArchivePage = true
      archiveToggleFunction = goToCurrentAnnouncements
    }
    // the top right button says Archive on Current, and Current on Archive

    return (
      <div className="pageWrapper">
        {topHeaderElement}
        <AnnouncementsPage
          isArchiveView={isOnArchivePage}
          onHomeClick={goToLandingPage}
          onAnnouncementsCrumbClick={goToCurrentAnnouncements}
          onArchiveToggleClick={archiveToggleFunction}
          onAnnouncementClick={openAnnouncementDetail}
        />
      </div>
    )
  }

  if (currentPageName === 'announcementDetail') {
    return (
      <div className="pageWrapper">
        {topHeaderElement}
        <AnnouncementDetailPage
          selectedAnnouncementId={selectedAnnouncementId}
          onHomeClick={goToLandingPage}
          onAnnouncementsCrumbClick={goToCurrentAnnouncements}
        />
      </div>
    )
  }
  // if neither matched we justkeep going and show the landing page below

  return (
    <div className="pageWrapper">

      {topHeaderElement}

      {/* EVERYTHING UNDER THE HEADER: left column + right sidebar */}
      <div className="pageBodyLayout">

        {/* LEFT: three rows stacked on top of each other */}
        <main className="mainContentColumn">

          {/* Row 1: Student Center, Announcements, What's happening */}
          <div className="topWidgetRow">
            <section className="widgetBox studentCenterBox">
              <h2 className="studentCenterLabel">Student Center</h2>
            </section>
              <Announcements onWidgetClick={goToCurrentAnnouncements} onArchiveLinkClick={goToArchivedAnnouncements} />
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