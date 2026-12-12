import { announcementList } from './data.js'
import './Announcements.css'

function Announcements({ onWidgetClick, onArchiveLinkClick }) {
  // both functions come from App.jsx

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

    <section className="widgetBox announcementsBox" onClick={onWidgetClick}>

      <h2 className="widgetTitle">Announcements</h2>

      <div className="announcementPreviewList">
        {previewAnnouncementElements}
      </div>

      <button
        className="archiveLinkButton"
        onClick={(archiveClickEvent) => {
          archiveClickEvent.stopPropagation()
          onArchiveLinkClick()
        }}
      >
        Announcement Archive ›
      </button>
    </section>

  )

}

export default Announcements