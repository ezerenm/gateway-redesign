import './App.css'

const studentAppTileNames = [

  'MyDPRC',
  'Canvas',
  'Email',
  'Class Schedule Search',
  'Student Jobs',
  'Navigator',
  'Scholarships',
  'Student Housing Portal',
  'Gatorpass',
  'Official Transcripts',
  'Help',
  'Surveys',
  'More',

]
// all of the 13 tiles in the Student Apps row in the same order as our Figma

function App() {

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

  return (
    <div className="pageWrapper">

      {/* HEADER: university name, Gateway title, profile circle */}
      <header className="topHeaderBar">
        <div className="headerTitleGroup">
          <p className="universityNameText">San Francisco State University</p>
          <h1 className="gatewayTitleText">Gateway</h1>
        </div>
        {/* Placeholder circle for the profile button (icon comes later) */}
        <div className="profileCircleButton"></div>
      </header>

      {/* EVERYTHING UNDER THE HEADER: left column + right sidebar */}
      <div className="pageBodyLayout">

        {/* LEFT: three rows stacked on top of each other */}
        <main className="mainContentColumn">

          {/* Row 1: Student Center, Announcements, What's happening */}
          <div className="topWidgetRow">
            <section className="widgetBox studentCenterBox">
              <h2 className="studentCenterLabel">Student Center</h2>
            </section>
            <section className="widgetBox announcementsBox">
              <h2 className="widgetTitle">Announcements</h2>
            </section>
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
            <section className="widgetBox myCoursesBox">
              <h2 className="widgetTitle myCoursesTitle">My Courses</h2>
            </section>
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