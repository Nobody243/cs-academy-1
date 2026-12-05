import { ArrowRight, GraduationCap, Presentation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { signInDemo } from "@/lib/auth/actions";
import { demoUser, type DemoRole } from "@/lib/auth/demo";

const personas: {
  role: DemoRole;
  icon: typeof GraduationCap;
  title: string;
  points: string[];
}[] = [
  {
    role: "student",
    icon: GraduationCap,
    title: "Continue as demo student",
    points: [
      "Enrolled in three courses at different stages",
      "Assignments to submit, one of them overdue",
      "Grades and written feedback to read",
    ],
  },
  {
    role: "teacher",
    icon: Presentation,
    title: "Continue as demo teacher",
    points: [
      "Teaches two courses with active rosters",
      "A queue of submissions waiting for a grade",
      "Can create courses, assignments and sessions",
    ],
  },
];

export function DemoSignIn({ next }: { next?: string }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {personas.map(({ role, icon: Icon, title, points }) => {
        const user = demoUser(role);
        return (
          <Card key={role} className="flex flex-col rounded-3xl shadow-none">
            <CardHeader>
              <Icon aria-hidden className="size-6 text-primary" />
              <CardTitle className="font-display pt-3 text-4xl leading-none">
                {role === "student" ? "Student portal" : "Teacher portal"}
              </CardTitle>
              <p className="font-mono text-xs text-muted-foreground">
                as {user.name} (sample {role})
              </p>
            </CardHeader>
            <CardContent className="flex-1">
              <ul className="space-y-2 text-sm text-muted-foreground">
                {points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span aria-hidden className="text-primary">
                      /
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <form action={signInDemo} className="w-full">
                <input type="hidden" name="role" value={role} />
                {next && <input type="hidden" name="next" value={next} />}
                <Button type="submit" className="w-full" variant={role === "student" ? "default" : "outline"}>
                  {title}
                  <ArrowRight aria-hidden />
                </Button>
              </form>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
