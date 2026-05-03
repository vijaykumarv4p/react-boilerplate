import { DashboardSidebar } from "@/pages/dashboard/components/DashboardSidebar";
import { DashboardHeader } from "@/pages/dashboard/components/DashboardHeader";
import { GreetingBanner } from "@/pages/dashboard/components/GreetingBanner";
import { PerformanceHeatMapCard } from "@/pages/dashboard/components/PerformanceHeatMapCard";
import { ClassHighlightsCard } from "@/pages/dashboard/components/ClassHighlightsCard";
import { AttendanceOverviewCard } from "@/pages/dashboard/components/AttendanceOverviewCard";
import { SmartActionsCard } from "@/pages/dashboard/components/SmartActionsCard";
import "@/styles/dashboard.css";

export function DashboardDesignPage() {
  return (
    <div className="smart-dashboard-page-1">
      <div className="smart-dashboard">
        <DashboardSidebar />

        <main className="smart-main">
          <DashboardHeader />
          <GreetingBanner />

          <section className="smart-grid">
            <PerformanceHeatMapCard />
            <ClassHighlightsCard />
            <AttendanceOverviewCard />
            <SmartActionsCard />
          </section>
        </main>
      </div>
    </div>
  );
}
