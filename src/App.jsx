import './App.css'

function App() {
  return (
    <div className="pageWrapper">

      <header className="topHeaderBar">
        <h1 className="siteTitle">SF State Gateway</h1>
      </header>

      <main className="landingPageGrid">
        <section className="widgetBox studentCenterBox">Student Center</section>
        <section className="widgetBox announcementsBox">Announcements</section>
        <section className="widgetBox studentAppsBox">Student Apps</section>
        <section className="widgetBox toDoListBox">To Do List</section>
        <section className="widgetBox myCoursesBox">My Courses</section>
        <section className="widgetBox advisingBox">Advising and Resources</section>
      </main>

    </div>
  )
}

export default App