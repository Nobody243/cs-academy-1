"use client";

import { usePortalUser } from "@/components/portal/portal-context";
import { PageHeading } from "@/components/portal/states";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent } from "@/components/ui/card";
import { CourseForm } from "./course-form";

export function NewCourse() {
  const user = usePortalUser();
  return (
    <>
      <PageHeading
        title="New course"
        description="Describe the course. You can keep it as a draft until it is ready."
      />
      <div className="max-w-3xl space-y-6">
        {user.isDemo && (
          <Alert>
            <AlertTitle>Demo mode</AlertTitle>
            <AlertDescription>
              The course is saved in this browser only, so it appears in your portal but not in
              the public catalogue.
            </AlertDescription>
          </Alert>
        )}
        <Card className="shadow-none">
          <CardContent className="p-6">
            <CourseForm />
          </CardContent>
        </Card>
      </div>
    </>
  );
}
