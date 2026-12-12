import { announcementList } from './data.js'
import './AnnouncementsArchivePage.css'

function AnnouncementArchivePage({ onBackClick }) {
  // onBackClick is the function App.jsx hands us

  const archiveCardElements = []

  for (let archiveIndex = 0; archiveIndex < announcementList.length; archiveIndex++) {

    const currentArchiveAnnouncement = announcementList[archiveIndex]

    archiveCardElements.push(
      <div className="archiveCard" key={currentArchiveAnnouncement.announcementId}>
        <div className="archiveCardTopRow">
          <p className="archiveCardTitle">{currentArchiveAnnouncement.announcementTitle}</p>
          <p className="archiveCardDate">{currentArchiveAnnouncement.postedDate}</p>
        </div>
        <p className="archiveCardBody">{currentArchiveAnnouncement.announcementBody}</p>
      </div>
    )
  }

  return (

    <div className="archivePageArea">

      <section className="widgetBox archivePanel">

        <div className="archiveHeaderRow">
          <button className="backToHomeButton" onClick={onBackClick}>
            ‹ Back
          </button>
          <h2 className="widgetTitle archivePageTitle">Announcement Archive</h2>
        </div>

        <div className="archiveListArea">
          {archiveCardElements}
        </div>

      </section>

    </div>

  )

}

export default AnnouncementArchivePage