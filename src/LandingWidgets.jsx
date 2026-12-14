import { campusEventList, toDoItemList, unpaidChargeList, advisingSectionList } from './data.js'
import './LandingWidgets.css'

const studentCenterUrl = 'https://cmsweb.sfsu.edu/psp/CSFPRDS/EMPLOYEE/SA/c/SA_LEARNER_SERVICES.SSS_STUDENT_CENTER.GBL?gsmobile=0'

function ChevronIcon({ pointsUp }) {

  let chevronPathShape = 'M6 9 L12 15 L18 9'
  // a V shape pointing down

  if (pointsUp) {

    chevronPathShape = 'M6 15 L12 9 L18 15'
    
  }
  // flipped so it points up

  return (

    <svg className="chevronIcon" viewBox="0 0 24 24" fill="none">
      <path d={chevronPathShape} stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>

  )
  // currentColor means the arrow uses whatever text color its parent has
}


export function StudentCenterWidget() {

  return (

    <a
      className="widgetBox studentCenterBox"
      href={studentCenterUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <img className="studentCenterIcons" src="/landingIcons/student-center-icons.svg" alt="" />
      <h2 className="studentCenterLabel">Student Center</h2>
    </a>

  )

}


export function HappeningWidget() {

  const eventCardElements = []

  for (let eventIndex = 0; eventIndex < campusEventList.length; eventIndex++) {

    const currentCampusEvent = campusEventList[eventIndex]

    eventCardElements.push(

      <div className="eventCard" key={currentCampusEvent.eventId}>
        <img className="eventPhoto" src={currentCampusEvent.imagePath} alt={currentCampusEvent.eventTitle} />
        <div className="eventTextColumn">
          <p className="eventCardTitle">{currentCampusEvent.eventTitle}</p>
          <div>
            <p className="eventDetailText">{currentCampusEvent.eventDay}</p>
            <p className="eventDetailText">{currentCampusEvent.eventTime}</p>
          </div>
        </div>
      </div>

    )
  }

  return (

    <section className="widgetBox happeningAtSfStateBox">
      <h2 className="widgetTitle">What's happening at SF State</h2>
      <div className="eventCardRow">
        {eventCardElements}
      </div>
    </section>

  )

}


export function ToDoListWidget() {

  let unfinishedToDoCount = 0

  for (let countIndex = 0; countIndex < toDoItemList.length; countIndex++) {

    if (toDoItemList[countIndex].isCompleted === false) {

      unfinishedToDoCount = unfinishedToDoCount + 1

    }
  }
  // the red badge shows how many aren't done yet

  const toDoCardElements = []

  for (let toDoIndex = 0; toDoIndex < toDoItemList.length; toDoIndex++) {

    const currentToDoItem = toDoItemList[toDoIndex]

    toDoCardElements.push(

      <div className="toDoItemCard" key={currentToDoItem.toDoId}>
        <p className="toDoItemTitle">{currentToDoItem.toDoTitle}</p>
        <p className="toDoItemDetails">{currentToDoItem.toDoDetails}</p>
      </div>

    )
  }

  return (

    <section className="widgetBox toDoListBox">

      <div className="toDoHeaderRow">
        <h2 className="widgetTitle">☰ To Do List</h2>
        <span className="toDoBadge">{unfinishedToDoCount}</span>
      </div>

      <div className="toDoItemsArea">
        {toDoCardElements}
      </div>

      <div className="toDoCollapseArrow">
        <ChevronIcon pointsUp={true} />
      </div>

    </section>

  )

}


export function AdvisingWidget() {

  const advisingSectionElements = []

  for (let sectionIndex = 0; sectionIndex < advisingSectionList.length; sectionIndex++) {

    const currentAdvisingSection = advisingSectionList[sectionIndex]

    let isThisSectionOpen = false

    if (sectionIndex === 0) {
      isThisSectionOpen = true
    }
    // only the first one shows open, like figma

    let sectionHeaderClassName = 'advisingSectionHeader'

    if (isThisSectionOpen) {
      sectionHeaderClassName = 'advisingSectionHeader openAdvisingSectionHeader'
    }

    const sectionLinkElements = []

    if (isThisSectionOpen) {

      for (let linkIndex = 0; linkIndex < currentAdvisingSection.sectionLinks.length; linkIndex++) {

        const currentLinkName = currentAdvisingSection.sectionLinks[linkIndex]

        sectionLinkElements.push(
          <div className="advisingLinkRow" key={currentLinkName}>
            {currentLinkName}
          </div>
        )
      }
    }
    // closed sections don't show their links

    advisingSectionElements.push(
      <div className="advisingSectionGroup" key={currentAdvisingSection.sectionName}>
        <div className={sectionHeaderClassName}>
          <img className="advisingSectionIcon" src={currentAdvisingSection.iconPath} alt="" />
          <span className="advisingSectionName">{currentAdvisingSection.sectionName}</span>
          <span className="advisingLinkCount">{currentAdvisingSection.sectionLinks.length}</span>
          <ChevronIcon pointsUp={isThisSectionOpen} />
        </div>
        {sectionLinkElements}
      </div>
    )
  }

  return (

    <section className="widgetBox advisingBox">
      <h2 className="widgetTitle advisingTitle">Advising & Resources</h2>
      <div className="advisingSectionList">
        {advisingSectionElements}
      </div>
      <button className="provideFeedbackButton">Provide Feedback</button>
    </section>

  )

}


export function FinancesWidget() {

  const chargeRowElements = []

  for (let chargeIndex = 0; chargeIndex < unpaidChargeList.length; chargeIndex++) {

    const currentUnpaidCharge = unpaidChargeList[chargeIndex]

    const formattedChargeAmount = '$' + currentUnpaidCharge.chargeAmount.toLocaleString('en-US', { minimumFractionDigits: 2 })
    // turns 5550 into $5,550.00

    chargeRowElements.push(
      <div className="chargeTableRow" key={currentUnpaidCharge.chargeItemName}>
        <span>{currentUnpaidCharge.chargeItemName}</span>
        <span>{currentUnpaidCharge.chargeDueDate}</span>
        <span className="chargeAmountCell">{formattedChargeAmount}</span>
      </div>
    )
  }

  return (

    <section className="widgetBox financesBox">

      <h2 className="widgetTitle financesTitle">
        <span className="dollarSignText">$</span> Finances
      </h2>

      <div className="chargesPanel">

        <p className="unpaidChargesLabel">Unpaid Charges</p>

        <div className="chargeTableRow chargeTableHeader">
          <span>Item</span>
          <span>Due Date</span>
          <span className="chargeAmountCell">Amount</span>
        </div>

        {chargeRowElements}

        <div className="chargePagerRow">
          <span className="pagerArrowFaded">‹</span>
          <span>1 of 3</span>
          <span className="pagerArrow">›</span>
        </div>

      </div>

      <div className="financeButtonRow">
        <button className="financeActionButton">Make A Payment</button>
        <button className="financeActionButton">View Account</button>
      </div>

    </section>

  )

}