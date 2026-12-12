import { announcementList } from './data.js'
import './AnnouncementDetailPage.css'

const shortMonthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

function AnnouncementDetailPage({ selectedAnnouncementId, onHomeClick, onAnnouncementsCrumbClick }) {

  let foundAnnouncement = announcementList[0]
  // starts as the first one just in case and then the loop finds the real one

  for (let searchIndex = 0; searchIndex < announcementList.length; searchIndex++) {

    if (announcementList[searchIndex].announcementId === selectedAnnouncementId) {

      foundAnnouncement = announcementList[searchIndex]

    }
  }

  const postedDatePieces = foundAnnouncement.postedDate.split('-')
  // 2026 12 12 tunrs into [2026, 12, 12]

  const postedYearText = postedDatePieces[0]

  const postedMonthText = shortMonthNames[Number(postedDatePieces[1]) - 1]
  // month 11 is spot 10 in the list because lists start at 0

  const postedDayText = Number(postedDatePieces[2])

  let tutorialLinkElement = null

  if (foundAnnouncement.showsTutorialLink) {

    tutorialLinkElement = (
      <p className="tutorialLinkLine">
        Don't know how to register for classes? <a className="tutorialLink" href="#">Click here for a tutorial.</a>
      </p>
      
    )
  }
  // only enrollment announcements get the tutorial line

  return (

    <div className="detailPageArea">

      <div className="breadcrumbRow">
        <button className="breadcrumbHomeButton" onClick={onHomeClick}>Home</button>
        <span className="breadcrumbSlash">/</span>
        <button className="breadcrumbLinkButton" onClick={onAnnouncementsCrumbClick}>Announcements</button>
      </div>

      <div className="detailCard">

        <div className="detailDateColumn">
          <p className="detailDatePart">{postedMonthText}</p>
          <p className="detailDatePart">{postedDayText}</p>
          <p className="detailDatePart">{postedYearText}</p>
        </div>

        <div className="detailContentColumn">
          <h2 className="detailTitle">{foundAnnouncement.announcementTitle}</h2>
          <p className="detailBody">{foundAnnouncement.announcementBody}</p>
          {tutorialLinkElement}
        </div>

      </div>

    </div>

  )

}

export default AnnouncementDetailPage