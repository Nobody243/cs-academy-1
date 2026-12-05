import { Badge } from "@/components/ui/badge";
import type { SubmissionStatus } from "@/lib/data/types";
import { cn } from "@/lib/utils";

const styles: Record<SubmissionStatus, { label: string; className: string }> = {
  todo: { label: "To do", className: "border-border text-muted-foreground" },
  overdue: { label: "Overdue", className: "border-destructive/50 text-destructive" },
  submitted: { label: "Submitted", className: "border-warning/50 text-warning" },
  graded: { label: "Graded", className: "border-success/50 text-success" },
};

export function StatusBadge({ status }: { status: SubmissionStatus }) {
  const style = styles[status];
  return (
    <Badge variant="outline" className={cn("rounded-sm font-mono font-normal", style.className)}>
      {style.label}
    </Badge>
  );
}
