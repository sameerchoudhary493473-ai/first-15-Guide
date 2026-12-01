window.GUIDE_DATA = {
  places: [
    { id: 'main-gate', name: 'Main Gate', category: 'Landmark', x: 45, y: 207, directions: 'You are at the main entrance to campus. The information desk is just inside the gate.', landmark: 'University Road', hours: 'Open 24 hours' },
    { id: 'academic-block', name: 'Academic Block 1', category: 'Classes', x: 132, y: 111, directions: 'From the main gate, walk straight along Campus Avenue. It is the second building on your left.', landmark: 'The central lawn', hours: '7:30 AM – 6:00 PM' },
    { id: 'hostel', name: 'Uni Hostel', category: 'Hostel', x: 279, y: 63, directions: 'From the main gate, follow Campus Avenue and turn right at the library. The hostel entrance is ahead on your right.', landmark: 'Next to the sports ground', hours: 'Entry desk open 24 hours' },
    { id: 'library', name: 'Central Library', category: 'Study', x: 223, y: 125, directions: 'Walk straight from the main gate. The library is the glass-fronted building just beyond the central lawn.', landmark: 'Across from Academic Block 1', hours: '8:00 AM – 10:00 PM' },
    { id: 'food-court', name: 'Uni Mall & Food Court', category: 'Food', x: 80, y: 75, directions: 'From the main gate, turn left at the first path. Follow the signs to Uni Mall.', landmark: 'Near the north parking area', hours: '9:00 AM – 9:30 PM' },
    { id: 'admin', name: 'Admissions & Admin Office', category: 'Office', x: 156, y: 187, directions: 'Walk straight from the main gate and take the first path to your right. The office is on the ground floor.', landmark: 'Beside the student plaza', hours: '9:00 AM – 5:00 PM, Mon–Sat' },
    { id: 'bank', name: 'Campus Bank & ATM', category: 'Services', x: 291, y: 164, directions: 'Continue past the library and follow the signs to the student services area.', landmark: 'Near the north hostel gate', hours: '10:00 AM – 4:00 PM, Mon–Fri' },
    { id: 'help-desk', name: 'Student Help Desk', category: 'Support', x: 92, y: 161, directions: 'From the main gate, walk toward the central lawn. The help desk is in the Welcome Centre on your left.', landmark: 'Welcome Centre, ground floor', hours: '8:30 AM – 6:00 PM, Mon–Sat' },
    { id: 'health-centre', name: 'University Health Centre', category: 'Health', x: 232, y: 199, directions: 'Head toward the library, then continue south along the marked path to the health centre.', landmark: 'Opposite the student plaza', hours: '9:00 AM – 5:00 PM; emergency support 24 hours' }
  ],
  quickSearches: ['My class', 'My hostel', 'Library', 'Food', 'Admin office', 'Bank', 'Help desk'],
  shortcuts: {
    'My class': 'academic-block', 'My hostel': 'hostel', 'Library': 'library', 'Food': 'food-court',
    'Admin office': 'admin', 'Bank': 'bank', 'Help desk': 'help-desk'
  },
  tasks: [
    { id: 'activate-id', day: 1, title: 'Collect your student ID card', description: 'Bring your admission confirmation and a photo ID to the Welcome Centre. Keep your ID with you around campus.', placeId: 'help-desk', office: 'Student Help Desk', contact: '01624 520 000', time: '9:00 AM – 5:00 PM' },
    { id: 'find-class', day: 1, title: 'Find your first classroom', description: 'Check your timetable for the room number, then locate your academic block before class starts.', placeId: 'academic-block', office: 'Academic Office', contact: '01624 520 100', time: '7:30 AM – 6:00 PM' },
    { id: 'settle-hostel', day: 2, title: 'Check in to your hostel', description: 'Visit your hostel reception with your allotment letter and student ID to collect your room key.', placeId: 'hostel', office: 'Hostel Warden', contact: '01624 520 210', time: 'Reception open 24 hours' },
    { id: 'campus-walk', day: 2, title: 'Take a campus orientation walk', description: 'Get familiar with the library, food court, health centre and the nearest student help desk.', placeId: 'library', office: 'Student Help Desk', contact: '01624 520 000', time: '8:30 AM – 6:00 PM' },
    { id: 'timetable', day: 3, title: 'Confirm your class timetable', description: 'Review your course schedule and ask your programme office about any room or section changes.', placeId: 'academic-block', office: 'Programme Office', contact: '01624 520 100', time: '9:00 AM – 5:00 PM' },
    { id: 'library-card', day: 4, title: 'Set up your library account', description: 'Bring your student ID to the library counter to activate borrowing and study-space access.', placeId: 'library', office: 'Library Circulation Desk', contact: '01624 520 320', time: '8:00 AM – 10:00 PM' },
    { id: 'meal-plan', day: 5, title: 'Explore your meal options', description: 'Find the dining spots that work for your schedule and check the available payment options.', placeId: 'food-court', office: 'Campus Dining', contact: '01624 520 410', time: '9:00 AM – 9:30 PM' },
    { id: 'student-portal', day: 6, title: 'Log in to your student portal', description: 'Use your university credentials to check announcements, course materials and important dates.', placeId: 'admin', office: 'IT Service Desk', contact: '01624 520 050', time: '9:00 AM – 5:00 PM' },
    { id: 'banking', day: 7, title: 'Locate banking and ATM services', description: 'Find the campus ATM and ask your bank about student account services if you need them.', placeId: 'bank', office: 'Campus Bank', contact: '01624 520 510', time: '10:00 AM – 4:00 PM' },
    { id: 'meet-advisor', day: 8, title: 'Meet your academic advisor', description: 'Your programme office can help you find your advisor and understand your course requirements.', placeId: 'academic-block', office: 'Programme Office', contact: '01624 520 100', time: '9:00 AM – 5:00 PM' },
    { id: 'clubs', day: 9, title: 'Find a club or student society', description: 'Look for student activities and ask the Student Affairs Office about joining a group.', placeId: 'admin', office: 'Student Affairs Office', contact: '01624 520 170', time: '9:00 AM – 5:00 PM' },
    { id: 'health-services', day: 10, title: 'Know where to get health support', description: 'Locate the health centre and save its contact details in case you need medical help.', placeId: 'health-centre', office: 'University Health Centre', contact: '01624 520 600', time: 'Emergency support 24 hours' },
    { id: 'fees', day: 11, title: 'Check your fee and finance details', description: 'Contact the Finance Office if you have questions about payments, receipts or deadlines.', placeId: 'admin', office: 'Finance Office', contact: '01624 520 130', time: '9:00 AM – 5:00 PM' },
    { id: 'safety', day: 12, title: 'Save important campus contacts', description: 'Keep the campus security, health centre and student support contacts somewhere easy to find.', placeId: 'help-desk', office: 'Campus Security', contact: '01624 520 999', time: 'Emergency line open 24 hours' },
    { id: 'study-space', day: 13, title: 'Find your favourite study spot', description: 'Explore library floors and quiet study spaces. Ask library staff about group rooms.', placeId: 'library', office: 'Library Information Desk', contact: '01624 520 320', time: '8:00 AM – 10:00 PM' },
    { id: 'ask-question', day: 14, title: 'Ask one question you have been saving', description: 'There is no silly question. Start with your programme office or the Student Help Desk.', placeId: 'help-desk', office: 'Student Help Desk', contact: '01624 520 000', time: '8:30 AM – 6:00 PM' },
    { id: 'you-belong', day: 15, title: 'Celebrate your first 15 days', description: 'You have found your way around. Check in with your advisor and make a plan for what comes next.', placeId: 'academic-block', office: 'Programme Office', contact: '01624 520 100', time: '9:00 AM – 5:00 PM' }
  ],
  offices: [
    { name: 'Student Help Desk', description: 'Directions, student services and general questions', phone: '01624 520 000', hours: '8:30 AM – 6:00 PM, Mon–Sat', symbol: '?' },
    { name: 'Academic / Programme Office', description: 'Timetables, classrooms and course questions', phone: '01624 520 100', hours: '9:00 AM – 5:00 PM, Mon–Sat', symbol: 'A' },
    { name: 'Hostel Warden', description: 'Room keys, hostel rules and accommodation support', phone: '01624 520 210', hours: 'Reception open 24 hours', symbol: 'H' },
    { name: 'University Health Centre', description: 'Medical advice and on-campus health support', phone: '01624 520 600', hours: 'Emergency support 24 hours', symbol: '+' },
    { name: 'Campus Security', description: 'Urgent safety concerns anywhere on campus', phone: '01624 520 999', hours: 'Emergency line open 24 hours', symbol: '!' }
  ]
};
