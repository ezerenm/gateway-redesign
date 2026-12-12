import { announcementList } from './data.js'
import './Announcements.css'

function Announcements({ onArchiveClick }) {
  // onArchiveClick is the function App.jsx hands us

  const previewAnnouncementElements = []

  for (let previewIndex = 0; previewIndex < 2; previewIndex++) {
    // only the first 2 fit on the landing page

    const currentPreviewAnnouncement = announcementList[previewIndex]

    previewAnnouncementElements.push(
      <p className="announcementPreviewText" key={currentPreviewAnnouncement.announcementId}>
        {currentPreviewAnnouncement.announcementTitle}
      </p>
    )
  }

  return (

    <section className="widgetBox announcementsBox">

      <h2 className="widgetTitle">Announcements</h2>

      <div className="announcementPreviewList">
        {previewAnnouncementElements}
      </div>

      <button className="archiveLinkButton" onClick={onArchiveClick}>
        Announcement Archive ›
      </button>

    </section>

  )

}

export default Announcements