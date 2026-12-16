# We Hate The Student Center App - SFSU Gateway Website Redesign

# CSC 642 Phase 5 of HCI Project

## How to set up

1. Install node.js

2. git clone https://github.com/ezerenm/gateway-redesign.git

3. cd gateway-redesign

4. run npm install and npm run dev

5. open on http://localhost:5173

## Implemented features

## Flow 1 is Announcements

- You're able to click the Announcements widget on the home page to open the Current Announcements page.
- In the page, you can use the search bar to look for specific announcements or use the category filter buttons (All, Registrar, Financial Aid, Campus Life, and IT).
- Date Range is built and you're able to pick a month, year, and date for announcements that were previously published.
- Announcements that are pinned will always show first (like schoolwide important announcements).
- Archive button takes you to the Announcement Archives page, and then Current button on the Announcement Archives page takes you back to Current Announcements.
- Announcements are clickable and you can view more detailed information about each.

## Flow 2 is My Courses

- There are clickable tabs that are named for each day of the schoolweek and it shows the classes for each day of the week.
- Each class has the vital information like the professor, the building, the start time and end time.
- Clicking the Full Weekly Schedule link on the top right takes you to  SFSU's real weekly schedule view in Student Center.

## Supporting Flows/Features

- The 12 Student Apps visible on the home page are all linked up to the real SFSU pages for each. 
- The More button is built, it opens an overlay on top of the home page with all 25 Student Apps. (24 Real SFSU Student Apps + 1 Help Student App created for this project) Every Student App is linked to its real SFSU page.

- The Student Center widget is linked to the real SFSU Student Center webpage. 
- The "Whats Happening at SF State", To Do List, Advising and Resources, and Finances widgets were designed and implemented to match our high fidelity prototype on Figma.
- The webpage will automaticall scale to any desktop screen size. We tested this using DevTools.

## Tools

- React
- Vite
- CSS
- Github
- Git
- Figma
- Canva
- VS Code

## Some notes and Limitations

- We use mock data
- When visiting the links to the SFSU pages, you need a SFSU login to see any content. 
- Only built for desktop screens.