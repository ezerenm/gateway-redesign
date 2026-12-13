import { studentAppTileList, moreAppTileList } from './data.js'
import './MoreAppsOverlay.css'

function MoreAppsOverlay({ onCloseClick }) {
  // onCloseClick to close the menu

  const allOverlayApps = []

  for (let mainAppIndex = 0; mainAppIndex < studentAppTileList.length; mainAppIndex++) {

    const currentMainApp = studentAppTileList[mainAppIndex]

    if (currentMainApp.appName !== 'More') {

      allOverlayApps.push(currentMainApp)
      
    }
    // skip the More app

  }

  for (let extraAppIndex = 0; extraAppIndex < moreAppTileList.length; extraAppIndex++) {

    allOverlayApps.push(moreAppTileList[extraAppIndex])

  }
  // main row apps come first and then the the 13 extra ones

  const overlayTileElements = []

  for (let overlayIndex = 0; overlayIndex < allOverlayApps.length; overlayIndex++) {

    const currentOverlayApp = allOverlayApps[overlayIndex]

    overlayTileElements.push(

      <a
        className="overlayAppTile"
        key={currentOverlayApp.appName}
        href={currentOverlayApp.appUrl}
        target="_blank"
        rel="noopener noreferrer"
      >
        <img className="overlayAppTileIcon" src={currentOverlayApp.iconPath} alt="" />
        <span className="overlayAppTileLabel">{currentOverlayApp.appName}</span>
      </a>

    )
  }

  return (

    <div className="moreAppsBackdrop" onClick={onCloseClick}>
      {/* clicking the dark part closes the menu */}

      <div className="moreAppsPanel" onClick={(panelClickEvent) => panelClickEvent.stopPropagation()}>
        {/* stopPropagation so clicking inside the panel doesn't close it */}

        <div className="moreAppsHeaderRow">
          <div className="moreAppsTitleGroup">
            <h2 className="moreAppsTitle">All Student Apps</h2>
          </div>
          <button className="moreAppsReturnButton" onClick={onCloseClick}>
            Return
          </button>
        </div>

        <div className="moreAppsGrid">
          {overlayTileElements}
        </div>

      </div>

    </div>

  )

}

export default MoreAppsOverlay