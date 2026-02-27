import { calendarCells } from "@/pages/dashboard/data";

const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const stateClassMap = {
  present: "calendar-cell--present",
  absent: "calendar-cell--absent",
  late: "calendar-cell--late",
  off: "calendar-cell--off",
} as const;

export function AttendanceOverviewCard() {
  return (
    <section className="smart-card">
      <header className="smart-card__header">
        <h3>Attendance Overview</h3>
        <p className="calendar-month">November 2026</p>
      </header>

      <div className="calendar-grid calendar-grid--labels">
        {dayNames.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>

      <div className="calendar-grid">
        {calendarCells.map((cell, index) => (
          <div key={`${cell.day ?? "off"}-${index}`} className={`calendar-cell ${stateClassMap[cell.state]}`}>
            {cell.day ?? ""}
          </div>
        ))}
      </div>

      <div className="calendar-legend">
        <span>
          <i className="dot dot--present" />
          Present
        </span>
        <span>
          <i className="dot dot--absent" />
          Absent
        </span>
        <span>
          <i className="dot dot--late" />
          Late
        </span>
      </div>
    </section>
  );
}
