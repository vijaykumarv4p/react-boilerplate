import type { CalendarCell, ClassHighlight, SidebarItem, SmartAction, SubjectPerformance } from "@/pages/dashboard/types";

export const sidebarItems: SidebarItem[] = [
  { label: "AI Smart Dashboard", active: true },
  { label: "Curriculum Overview" },
  { label: "Gradebook" },
  { label: "Progress Report" },
  { label: "Analytics" },
  { label: "Announcements" },
  { label: "Communication Hub" },
  { label: "Calendar" },
];

export const subjectPerformance: SubjectPerformance[] = [
  { subject: "Mathematics", level: "excellent" },
  { subject: "Science", level: "excellent" },
  { subject: "English", level: "excellent" },
  { subject: "Social Studies", level: "moderate" },
  { subject: "Art and Craft", level: "excellent" },
  { subject: "Physical Education", level: "excellent" },
  { subject: "Performing Arts", level: "moderate" },
  { subject: "Life Skills", level: "excellent" },
];

export const aiInsights: string[] = [
  "Your class shows strong consistency in core subjects like Mathematics and English.",
  "Calendar events indicate upcoming tasks due this week. Prioritize review slots.",
  "Encourage teamwork activities to strengthen peer collaboration and confidence.",
];

export const classHighlights: ClassHighlight[] = [
  {
    title: "Fractions in Real Life",
    topic: "Assignment",
    priority: "High",
    note: "Six students need additional practice with equivalent fractions.",
    due: "Due today",
  },
  {
    title: "Science Solar System",
    topic: "Academic",
    priority: "Medium",
    note: "Project submissions improved with visual aids and structured rubrics.",
    due: "Due in 2 days",
  },
  {
    title: "Disturbance During Class",
    topic: "Incident",
    priority: "Low",
    note: "Discussion resolved quickly and group behavior normalized after feedback.",
    due: "Logged today",
  },
  {
    title: "History Essay",
    topic: "Assignment",
    priority: "Medium",
    note: "Three essays are still pending peer review.",
    due: "Due tomorrow",
  },
];

export const smartActions: SmartAction[] = [
  {
    title: "Parent-Teacher Meeting",
    type: "High",
    detail: "Some learners need alignment between classroom progress and home support.",
  },
  {
    title: "Parent Consent Form",
    type: "High",
    detail: "Two responses are pending for next week's school excursion.",
  },
  {
    title: "Student Progress Report Available",
    type: "Medium",
    detail: "Review summary cards to identify two students needing extra support.",
  },
  {
    title: "Profile Information Update Needed",
    type: "Low",
    detail: "A few student emergency contact fields are incomplete.",
  },
];

export const calendarCells: CalendarCell[] = [
  { day: null, state: "off" },
  { day: null, state: "off" },
  { day: null, state: "off" },
  { day: null, state: "off" },
  { day: 1, state: "present" },
  { day: 2, state: "present" },
  { day: 3, state: "off" },
  { day: 4, state: "present" },
  { day: 5, state: "present" },
  { day: 6, state: "present" },
  { day: 7, state: "present" },
  { day: 8, state: "late" },
  { day: 9, state: "present" },
  { day: 10, state: "off" },
  { day: 11, state: "present" },
  { day: 12, state: "present" },
  { day: 13, state: "present" },
  { day: 14, state: "present" },
  { day: 15, state: "present" },
  { day: 16, state: "present" },
  { day: 17, state: "off" },
  { day: 18, state: "present" },
  { day: 19, state: "present" },
  { day: 20, state: "present" },
  { day: 21, state: "present" },
  { day: 22, state: "absent" },
  { day: 23, state: "present" },
  { day: 24, state: "off" },
  { day: 25, state: "present" },
  { day: 26, state: "present" },
  { day: 27, state: "present" },
  { day: 28, state: "late" },
  { day: 29, state: "present" },
  { day: 30, state: "present" },
  { day: null, state: "off" },
];
