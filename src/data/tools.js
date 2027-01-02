import { utilityTools } from './utilityTools';

// Each entry creates a directory listing, metadata, sitemap entry and /tools/:slug page.
export const tools = [
  {slug:"vehicle-maintenance-log", vehicleLog:true, category:"Everyday", name:"Vehicle Maintenance Log and Service History Tracker", description:"Record car services and repairs by vehicle, date, odometer, cost and receipt reference. Search your history, save locally and export CSV or JSON. Free, no signup."},
  {slug:"social-media-content-calendar", contentCalendar:true, category:"Marketing", name:"Social Media Content Calendar Planner", description:"Plan posts by date, platform and format with captions, asset notes and publishing status. Filter your weekly calendar, save locally and export CSV or JSON. No signup."},
  {slug:"exam-mistake-log-tracker", mistakes:true, category:"Study", name:"Exam Mistake Log and Retest Tracker", description:"Track exam errors by course, diagnose causes, plan corrections and review dates, log retest evidence and export your mistake log. Free, no signup."},
  {slug:"product-photography-shot-list", shots:true, category:"Business", name:"Product Photography Shot List and Approval Tracker", description:"Plan each product photo by SKU and angle, check capture and reshoot status, record file references and export a shot list. Free local browser workspace."},
  {slug:"project-decision-log", decisions:true, category:"Business", name:"Project Decision Log and Review Tracker", description:"Document project choices, alternatives and reasons. Track review dates, link replacements, search decisions and export a CSV or JSON backup. No signup."},
  {slug:"subscription-renewal-tracker", subscriptions:true, category:"Everyday", name:"Subscription Renewal Tracker", description:"Track recurring subscriptions, review dates and upcoming renewals. Compare monthly and annual costs by currency, save locally and export CSV or JSON without signing up."},
  {slug:'gift-budget-tracker', deadlines:'gifts', category:'Everyday', name:'Gift Budget and Shopping Tracker', description:'Plan gifts by recipient, compare actual spending with your budget and track what still needs wrapping or delivery. Save locally and export your list.'},
  {slug:'assignment-planner', deadlines:'study', category:'Study', name:'Assignment Planner and Deadline Tracker', description:'Sort homework by due date, log minutes by course and see the workload left before submission. Back up your assignment list or export a study plan.'},
  {slug:'borrowed-item-tracker', tracker:'loans', category:'Everyday', name:'Borrowed and Lent Item Tracker', description:'Record who has each borrowed or lent item, check return dates and mark complete sets returned. Export a handoff list without signing up.'},
  {slug:'weekly-habit-tracker', tracker:'habits', category:'Planning', name:'Weekly Habit Tracker With Flexible Goals', description:'Choose how many days per week each habit needs, check off dates and review past weeks. Save progress locally and export your weekly habit log.'},
  {slug:'farewell-gate', category:'Planning', name:'Farewell Gate · QR Event Check-in', description:'Test QR tickets, event entry and one-time dinner passes. Import a sample CSV, scan tickets and download attendance reports in your browser.'},
  {slug:'weekly-meal-planner', weekly:'meal', category:'Planning', name:'Weekly Meal Planner and Grocery List', description:'Plan breakfast, lunch and dinner for seven days. Combine matching ingredient quantities automatically and download a grocery list and menu.'},
  {slug:'music-practice-tracker', weekly:'music', category:'Everyday', name:'Music Practice Tracker and Journal', description:'Log practice sessions by piece, set a weekly minutes goal and save notes for next time. Review any week and export your music practice journal.'},
  {slug:'return-tracker', checklist:'returns', category:'Everyday', name:'Online Return and Refund Tracker', description:'Organize shopping returns by store, flag deadlines and follow up on pending refunds. Save locally and export your return list without signing up.'},
  {slug:'packing-list', checklist:'packing', category:'Planning', name:'Reusable Travel Packing List', description:'Build a packing checklist by bag or traveler, count packed quantities and find missing items. Export the list and reset progress for your next trip.'},
  {slug:'quote-builder', builder:'quote', category:'Business', name:'Free Quote Builder for Freelancers', description:'Create an itemized client quote with quantities, unit prices and scope notes. Edit line items, save locally and download a shareable text quote.'},
  {slug:'run-of-show', builder:'event', category:'Planning', name:'Run of Show Generator for Events', description:'Build an event run sheet with owners and cues. Reorder segments, recalculate start and end times automatically and export a schedule for your crew.'},
  {slug:'inventory-tracker', ledger:'stock', category:'Business', name:'Inventory Tracker & Low Stock Alerts', description:'Track stock in and out by SKU, flag items at their reorder level and export inventory counts and movement history as CSV. Free, no sign-up.'},
  {slug:'reading-log', ledger:'books', category:'Study', name:'Reading Log & Book Progress Tracker', description:'Track pages read each day across multiple books. Start at your current page, review progress and export your reading log without an account.'},
  {slug:'freelance-timesheet', planner:'work', category:'Business', name:'Freelance Timesheet & Billable Hours Tracker', description:'Log work by client, subtract breaks, calculate hourly fees and export a filtered CSV timesheet. Track unbilled sessions without signing up.'},
  {slug:'cleaning-schedule', planner:'home', category:'Everyday', name:'Recurring Cleaning Schedule Planner', description:'Organize chores by room and person. See what is due today, mark tasks done and automatically plan the next cleaning date. Download a reusable schedule.'},
  {
    slug: 'text-to-handwriting',
    category: 'Study',
    name: 'Inkcraft Text to Handwriting Converter',
    description: 'Turn typed notes into handwritten pages with ballpoint or fountain pen ink and marker headings. Download a PNG or print to PDF for free.',
  },
  {slug:'job-application-tracker', workflow:'jobs', category:'Careers', name:'Job Application Tracker', description:'Track job applications and interviews for free. Sort follow-ups by date, filter by hiring stage and back up your job search without an account.'},
  {slug:'flashcard-maker', workflow:'cards', category:'Study', name:'Flashcard Maker & Review Decks', description:'Make free online flashcards, study one deck at a time, retry missed questions and export your cards with review progress. No sign-up needed.'},
  {slug:'grocery-budget-planner',daily:'shop',category:'Everyday',name:'Grocery List & Budget Planner',description:'Build a free shopping list with prices and quantities. Track your cart total, see what is left to buy and save weekly grocery lists without signing up.'},
  {slug:'shared-expense-tracker',daily:'split',category:'Everyday',name:'Shared Expense Tracker & Bill Splitter',description:'Split bills with roommates or friends. Log multiple payers, choose who shares each expense and see who owes whom. Free, with no sign-up.'},
  {
    slug: 'cipherlab',
    category: 'Study',
    name: 'CipherLab',
    description:
      'Encrypt and decrypt a message with ten classical ciphers. Follow the calculations one letter at a time.',
  },
  {
    slug: 'codemotion',
    category: 'Study',
    name: 'CodeMotion Lab',
    description:
      'Learn DSA, object-oriented programming and core coding concepts with 63 interactive 2D and 3D simulations, 243 hands-on operations, custom inputs, execution traces and C++, Python and JavaScript reference code.',
  },
  ...utilityTools,
];
