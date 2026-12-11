export const studentAppTileNames = [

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
// moved here from App.jsx so all fake data lives in one file


export const announcementList = [

  {

    announcementId: 1,
    announcementTitle: 'Gators Go Green! Sign up for the gardening club!',
    announcementBody: 'Help plant and care for the campus garden every Wednesday at noon.',
    postedDate: '2026-11-20',
    isPinned: false,

  },

  {

    announcementId: 2,
    announcementTitle: 'SFSU Wrestling Tryouts are now open!',
    announcementBody: 'Tryouts are in the Gym, Room 101. Bring water and athletic shoes.',
    postedDate: '2026-11-18',
    isPinned: false,

  },

  {

    announcementId: 3,
    announcementTitle: 'Spring 2027 enrollment dates are posted',
    announcementBody: 'Check your Student Center for your enrollment appointment time.',
    postedDate: '2026-11-10',
    isPinned: false,

  },

  {

    announcementId: 4,
    announcementTitle: 'Library extends hours for finals week',
    announcementBody: 'J. Paul Leonard Library is open until 2 am from Dec 7 to Dec 18.',
    postedDate: '2026-12-01',
    isPinned: false,

  },

  {

    announcementId: 5,
    announcementTitle: 'Reset your SFSU password before Jan 5',
    announcementBody: 'Old passwords will stop working for Wi-Fi and email after Jan 5.',
    postedDate: '2026-10-28',
    isPinned: false,

  },

]
// dates are written year-month-day so we can sort and filter them later


export const campusEventList = [

  {

    eventId: 1,
    eventTitle: 'Video Game Lab',
    eventDay: 'Thursday, November 5',
    eventTime: '6:00 pm - 8:30 pm',

  },

  {

    eventId: 2,
    eventTitle: 'S.K.A.T.E Competition',
    eventDay: 'Friday, November 6',
    eventTime: '1:00 pm - 4:00 pm',

  },

]


export const coursesByDay = {

  Monday: [

    { courseCode: 'CSC 566', startTime: '10:30', endTime: '11:45 am', buildingName: 'Burk Hall', professorName: 'Prof. Sid' },
    { courseCode: 'CSC 619', startTime: '12:00', endTime: '3:45 pm', buildingName: 'HSS', professorName: 'Prof. Galla' },

  ],

  Tuesday: [

    { courseCode: 'CSC 642', startTime: '9:30', endTime: '10:45 am', buildingName: 'Thornton Hall', professorName: 'Dr. Agha' },

  ],

  Wednesday: [

    { courseCode: 'CSC 566', startTime: '10:30', endTime: '11:45 am', buildingName: 'Burk Hall', professorName: 'Prof. Sid' },
    { courseCode: 'CSC 619', startTime: '12:00', endTime: '3:45 pm', buildingName: 'HSS', professorName: 'Prof. Galla' },

  ],

  Thursday: [

    { courseCode: 'CSC 642', startTime: '9:30', endTime: '10:45 am', buildingName: 'Thornton Hall', professorName: 'Dr. Agha' },

  ],

  Friday: [],
  // empty on purpose so we can show a "No classes today" message

}
// each day name holds a list of that day's classes


export const toDoItemList = [

  {

    toDoId: 1,
    toDoTitle: 'Spring Enrollment - Nov 16',
    toDoDetails: "You're set to enroll from 11/16/2026 12:00pm - 01/30/2027 11:59pm",
    isCompleted: false,

  },

  {

    toDoId: 2,
    toDoTitle: 'Book An Appointment With Prof. G',
    toDoDetails: "You've set up a zoom meeting with Professor Galla on 11/19/2026 1:00pm - 2:00pm",
    isCompleted: false,

  },

  {

    toDoId: 3,
    toDoTitle: 'Pay Tuition - Nov 21',
    toDoDetails: 'Your Tuition is due on 11/21/2026 11:59 pm',
    isCompleted: false,
    
  },

]
// the red badge number will be how many of these are not completed


export const unpaidChargeList = [

  { chargeItemName: 'Estimated Tuition', chargeDueDate: '2/15/2027', chargeAmount: 5550.00 },
  { chargeItemName: 'Rec&Wellness Fee', chargeDueDate: '2/15/2027', chargeAmount: 190.00 },
  { chargeItemName: 'Health Service Fee', chargeDueDate: '2/15/2027', chargeAmount: 382.00 },

]
// amounts are plain numbers (no $) so we can add them up later


export const advisingSectionList = [

  {

    sectionName: 'Advising',
    sectionLinks: ['Advising Hub', 'Bulletin', 'Academic Departments'],

  },

  {

    sectionName: 'Registration',
    sectionLinks: ['Class Schedule', 'Add or Drop Classes', 'Enrollment Dates'],

  },

  {

    sectionName: 'Campus Life',
    sectionLinks: ['Student Organizations', 'Events Calendar', 'Recreation & Wellness', 'Dining'],

  },

  {

    sectionName: 'Health',
    sectionLinks: ['Student Health Center', 'Counseling Services', 'Health Insurance'],

  },

  {

    sectionName: 'Support',
    sectionLinks: ['DPRC', 'IT Help Desk'],

  },

]
// the number next to each header is just how many links are in sectionLinks