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
    announcementCategory: 'Campus Life',
    postedDate: '2026-12-01',
    isPinned: false,
    isArchived: false,
    showsTutorialLink: false,

  },

  {

    announcementId: 2,
    announcementTitle: 'SFSU Wrestling Tryouts are now open!',
    announcementBody: 'Tryouts are in the Gym, Room 101. Bring water and athletic shoes.',
    announcementCategory: 'Campus Life',
    postedDate: '2026-11-30',
    isPinned: false,
    isArchived: false,
    showsTutorialLink: false,

  },

  {

    announcementId: 3,
    announcementTitle: 'Enrollment for Spring 2027 is now open!',
    announcementBody: 'Enrollment for Spring 2027 is now available. Apply Now.',
    announcementCategory: 'Registrar',
    postedDate: '2026-11-09',
    isPinned: true,
    isArchived: false,
    showsTutorialLink: true,

  },

  {

    announcementId: 4,
    announcementTitle: 'Financial Aid for 2026-2027 is now open!',
    announcementBody: 'FAFSA has now been opened for the 2026-2027 school year. Apply Now.',
    announcementCategory: 'Financial Aid',
    postedDate: '2026-11-20',
    isPinned: false,
    isArchived: false,
    showsTutorialLink: false,

  },

  {

    announcementId: 5,
    announcementTitle: 'Expect internet connection issues ahead of the storm.',
    announcementBody: 'Storming winds and heavy downpour is expected in the upcoming week. IT warns ahead for connection issues.',
    announcementCategory: 'IT',
    postedDate: '2026-11-25',
    isPinned: false,
    isArchived: false,
    showsTutorialLink: false,

  },

  {

    announcementId: 6,
    announcementTitle: 'Psychology Graduates Bonfire @ Ocean Beach',
    announcementBody: 'The Psychology department is hosting a graduate bonfire at Ocean Beach!',
    announcementCategory: 'Campus Life',
    postedDate: '2026-11-28',
    isPinned: false,
    isArchived: false,
    showsTutorialLink: false,

  },

  {

    announcementId: 7,
    announcementTitle: 'Enrollment for Spring 2021 is now open!',
    announcementBody: 'Enroll for Spring 2021 classes. Enroll here.',
    announcementCategory: 'Registrar',
    postedDate: '2020-11-09',
    isPinned: false,
    isArchived: true,
    showsTutorialLink: true,

  },

  {

    announcementId: 8,
    announcementTitle: 'Financial Aid for 2020-2021 is now open!',
    announcementBody: 'FAFSA has now been opened for the 2020-2021 school year. Apply Now.',
    announcementCategory: 'Financial Aid',
    postedDate: '2020-11-16',
    isPinned: false,
    isArchived: true,
    showsTutorialLink: false,

  },

  {

    announcementId: 9,
    announcementTitle: 'SFSU is upgrading to fiber optic cables!',
    announcementBody: 'SFSU is receiving a major upgrade to our connection.',
    announcementCategory: 'IT',
    postedDate: '2020-11-20',
    isPinned: false,
    isArchived: true,
    showsTutorialLink: false,

  },

  {

    announcementId: 10,
    announcementTitle: 'Allie will be taking pictures at Malcolm X Plaza on 12/5',
    announcementBody: 'Get your perfect picture with our very own Allie at Malcolm X Plaza!',
    announcementCategory: 'Campus Life',
    postedDate: '2020-12-01',
    isPinned: false,
    isArchived: true,
    showsTutorialLink: false,

  },

]
// isArchived decides if it shows on the Current page or the Archive page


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