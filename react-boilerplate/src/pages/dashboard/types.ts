export type SidebarItem = {
  label: string;
  active?: boolean;
};

export type PerformanceLevel = "excellent" | "moderate" | "critical";

export type SubjectPerformance = {
  subject: string;
  level: PerformanceLevel;
};

export type ClassHighlight = {
  title: string;
  topic: string;
  priority: "High" | "Medium" | "Low";
  note: string;
  due: string;
};

export type SmartAction = {
  title: string;
  type: "High" | "Medium" | "Low";
  detail: string;
};

export type CalendarCell = {
  day: number | null;
  state: "present" | "absent" | "late" | "off";
};
