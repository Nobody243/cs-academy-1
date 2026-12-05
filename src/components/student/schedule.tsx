"use client";

import { ScheduleList } from "@/components/portal/schedule-list";
import { PageHeading, QueryBoundary } from "@/components/portal/states";
import { useStudentSchedule } from "@/hooks/use-portal-data";

export function StudentSchedule() {
  const schedule = useStudentSchedule();

  return (
    <>
      <PageHeading
        title="Schedule"
        description="Live sessions for your courses, open webinars and upcoming deadlines. Times are in UTC."
      />
      <QueryBoundary query={schedule}>
        {(events) => (
          <ScheduleList events={events} emptyText="You have no upcoming sessions or deadlines." />
        )}
      </QueryBoundary>
    </>
  );
}
