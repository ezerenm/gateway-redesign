import { useState } from 'react'
import { announcementList } from './data.js'
import './AnnouncementsPage.css'
import searchIcon from './assets/search-magnifier.svg'
import calendarIcon from './assets/date-range.svg'
import pinIcon from './assets/pinned.svg'
import megaphoneIcon from './assets/megaphone.svg'

const categoryFilterNames = ['All', 'Registrar', 'IT', 'Financial Aid', 'Campus Life']
// the filter chips, in the same order as our Figma

const labelMonthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function formatDateForLabel(rawDateText) {

  const rawDatePieces = rawDateText.split('-')
  // '2026-11-20' becomes ['2026', '11', '20']

  const labelMonthText = labelMonthNames[Number(rawDatePieces[1]) - 1]
  const labelDayText = Number(rawDatePieces[2])
  const labelYearText = rawDatePieces[0]

  return labelMonthText + ' ' + labelDayText + ', ' + labelYearText
  // gives back something like 'Nov 20, 2026'
}

function AnnouncementsPage({ isArchiveView, onHomeClick, onAnnouncementsCrumbClick, onArchiveToggleClick, onAnnouncementClick }) {

  const [searchText, setSearchText] = useState('')
  // whatever the user has typed in the search bar

  const [selectedCategoryName, setSelectedCategoryName] = useState('All')
  // which filter chip is picked

  const [isDateRangeOpen, setIsDateRangeOpen] = useState(false)
  // whether the From and To pickers are showing

  const [rangeStartDate, setRangeStartDate] = useState('')
  const [rangeEndDate, setRangeEndDate] = useState('')
  // empty text means that side of the range isn't picked yet

  function toggleDateRangePanel() {
    setIsDateRangeOpen(!isDateRangeOpen)
  }
  // ! flips true to false and false to true

  function clearDateRange() {
    setRangeStartDate('')
    setRangeEndDate('')
  }

  let breadcrumbEndElements = <span className="breadcrumbCurrentText">Announcements</span>

  if (isArchiveView) {
    breadcrumbEndElements = (

      <>
        <button className="breadcrumbLinkButton" onClick={onAnnouncementsCrumbClick}>Announcements</button>
        <span className="breadcrumbSlash">/</span>
        <span className="breadcrumbCurrentText">Archive</span>
      </>

    )
  }

  let archiveToggleText = 'Archive'
  let dateRangeLabelText = 'Current (last 2 weeks)'

  if (isArchiveView) {
    archiveToggleText = 'Current'
    dateRangeLabelText = 'November - December 2020'
  }

  if (rangeStartDate !== '' && rangeEndDate !== '') {
    dateRangeLabelText = formatDateForLabel(rangeStartDate) + ' - ' + formatDateForLabel(rangeEndDate)
  } else if (rangeStartDate !== '') {
    dateRangeLabelText = 'From ' + formatDateForLabel(rangeStartDate)
  } else if (rangeEndDate !== '') {
    dateRangeLabelText = 'Until ' + formatDateForLabel(rangeEndDate)
  }
  // once a date is picked, the gold label shows the range instead

  let dateRangeButtonClassName = 'dateRangeButton'

  if (isDateRangeOpen || rangeStartDate !== '' || rangeEndDate !== '') {
    dateRangeButtonClassName = 'dateRangeButton activeDateRangeButton'
  }
  // the button turns gold while it's open or while a range is being used

  let dateRangeWarningElement = null

  if (rangeStartDate !== '' && rangeEndDate !== '' && rangeStartDate > rangeEndDate) {
    dateRangeWarningElement = (
      <span className="dateRangeWarning">The From date is after the To date</span>
    )
  }

  let dateRangePanelElement = null

  if (isDateRangeOpen) {
    dateRangePanelElement = (
      <div className="dateRangePanel">

        <label className="dateRangeFieldLabel">
          From
          <input
            className="dateRangeInput"
            type="date"
            value={rangeStartDate}
            onChange={(startDateEvent) => setRangeStartDate(startDateEvent.target.value)}
          />
        </label>

        <label className="dateRangeFieldLabel">
          To
          <input
            className="dateRangeInput"
            type="date"
            value={rangeEndDate}
            onChange={(endDateEvent) => setRangeEndDate(endDateEvent.target.value)}
          />
        </label>

        <button className="clearDateRangeButton" onClick={clearDateRange}>
          Clear
        </button>

        {dateRangeWarningElement}

      </div>
    )
  }
  // only shows up after clicking Date Range

  const categoryChipButtons = []

  for (let chipIndex = 0; chipIndex < categoryFilterNames.length; chipIndex++) {

    const currentChipName = categoryFilterNames[chipIndex]

    let chipClassName = 'categoryChipButton'

    if (currentChipName === selectedCategoryName) {
      chipClassName = 'categoryChipButton selectedCategoryChip'
    }

    categoryChipButtons.push(
      <button
        className={chipClassName}
        key={currentChipName}
        onClick={() => setSelectedCategoryName(currentChipName)}
      >
        {currentChipName}
      </button>
    )
  }

  // keep only the announcements that pass every filter
  const matchingAnnouncements = []
  const lowercaseSearchText = searchText.toLowerCase()
  // lowercase so "FAFSA" and "fafsa" both match

  for (let listIndex = 0; listIndex < announcementList.length; listIndex++) {

    const currentListAnnouncement = announcementList[listIndex]

    let passesAllFilters = true

    if (currentListAnnouncement.isArchived !== isArchiveView) {
      passesAllFilters = false
    }
    // Current page only shows current ones, Archive page only shows old ones

    if (selectedCategoryName !== 'All' && currentListAnnouncement.announcementCategory !== selectedCategoryName) {
      passesAllFilters = false
    }

    const lowercaseTitle = currentListAnnouncement.announcementTitle.toLowerCase()
    const lowercaseBody = currentListAnnouncement.announcementBody.toLowerCase()

    if (!lowercaseTitle.includes(lowercaseSearchText) && !lowercaseBody.includes(lowercaseSearchText)) {
      passesAllFilters = false
    }
    // an empty search bar matches everything

    if (rangeStartDate !== '' && currentListAnnouncement.postedDate < rangeStartDate) {
      passesAllFilters = false
    }
    // posted before the From date

    if (rangeEndDate !== '' && currentListAnnouncement.postedDate > rangeEndDate) {
      passesAllFilters = false
    }
    // posted after the To date

    if (passesAllFilters) {
      matchingAnnouncements.push(currentListAnnouncement)
    }
  }

  // the pinned ones go first
  const pinnedAnnouncements = []
  const unpinnedAnnouncements = []

  for (let sortIndex = 0; sortIndex < matchingAnnouncements.length; sortIndex++) {

    const currentSortAnnouncement = matchingAnnouncements[sortIndex]

    if (currentSortAnnouncement.isPinned) {
      pinnedAnnouncements.push(currentSortAnnouncement)
    } else {
      unpinnedAnnouncements.push(currentSortAnnouncement)
    }
  }

  const sortedAnnouncements = pinnedAnnouncements.concat(unpinnedAnnouncements)
  // concat glues the two lists together and the pinned is first

  // turning each one into a card
  const announcementCardElements = []

  for (let cardIndex = 0; cardIndex < sortedAnnouncements.length; cardIndex++) {

    const currentCardAnnouncement = sortedAnnouncements[cardIndex]

    let cardIconImage = megaphoneIcon
    let pinnedTagElement = null

    if (currentCardAnnouncement.isPinned) {
      cardIconImage = pinIcon
      pinnedTagElement = <span className="announcementTag">Pinned</span>
    }

    announcementCardElements.push(
      <div
        className="announcementCard"
        key={currentCardAnnouncement.announcementId}
        onClick={() => onAnnouncementClick(currentCardAnnouncement.announcementId)}
      >
        <img className="announcementCardIcon" src={cardIconImage} alt="" />
        <div className="announcementCardText">
          <div className="announcementTagRow">
            {pinnedTagElement}
            <span className="announcementTag">{currentCardAnnouncement.announcementCategory}</span>
          </div>
          <p className="announcementCardTitle">{currentCardAnnouncement.announcementTitle}</p>
          <p className="announcementCardBody">{currentCardAnnouncement.announcementBody}</p>
        </div>
      </div>
    )
  }

  if (announcementCardElements.length === 0) {
    announcementCardElements.push(
      <p className="noAnnouncementsMessage" key="noAnnouncementsMessage">
        No announcements match your search. Try a different word or filter.
      </p>
    )
  }

  return (

    <div className="announcementsPageArea">

      <div className="breadcrumbRow">
        <button className="breadcrumbHomeButton" onClick={onHomeClick}>Home</button>
        <span className="breadcrumbSlash">/</span>
        {breadcrumbEndElements}
      </div>

      <div className="announcementControlsRow">
        <div className="searchBarBox">
          <img className="searchIconImage" src={searchIcon} alt="" />
          <input
            className="announcementSearchInput"
            type="text"
            placeholder="Search announcements"
            value={searchText}
            onChange={(typingEvent) => setSearchText(typingEvent.target.value)}
          />
          {/* every keystroke saves the new text, which redraws the list */}
        </div>
        <button className="archiveToggleButton" onClick={onArchiveToggleClick}>
          {archiveToggleText}
        </button>
      </div>

      <div className="filterRow">
        {categoryChipButtons}
        <span className="dateRangeLabel">{dateRangeLabelText}</span>
        <button className={dateRangeButtonClassName} onClick={toggleDateRangePanel}>
          <img className="calendarIconImage" src={calendarIcon} alt="" />
          Date Range
        </button>
      </div>

      {dateRangePanelElement}

      <div className="announcementCardList">
        {announcementCardElements}
      </div>

    </div>

  )

}

export default AnnouncementsPage