"use client";

import { Search, X } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LEVELS, TRACKS, type Course } from "@/lib/data/types";
import { CourseCard } from "./course-card";

const ALL = "all";

const DURATIONS = [
  { value: "short", label: "Up to 8 weeks", test: (w: number) => w <= 8 },
  { value: "medium", label: "9 to 12 weeks", test: (w: number) => w >= 9 && w <= 12 },
  { value: "long", label: "13 weeks or more", test: (w: number) => w >= 13 },
];

function FilterSelect({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="eyebrow">
        {label}
      </Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="bg-background">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>Any</SelectItem>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function CourseCatalogue({ courses }: { courses: Course[] }) {
  const router = useRouter();
  const params = useSearchParams();

  const initialTrack = TRACKS.find((t) => t === params.get("track")) ?? ALL;
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<string>(initialTrack);
  const [level, setLevel] = useState<string>(ALL);
  const [duration, setDuration] = useState<string>(ALL);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const durationTest = DURATIONS.find((d) => d.value === duration)?.test;
    return courses.filter((course) => {
      if (track !== ALL && course.track !== track) return false;
      if (level !== ALL && course.level !== level) return false;
      if (durationTest && !durationTest(course.weeks)) return false;
      if (!needle) return true;
      return [course.title, course.code, course.summary, course.instructorName, ...course.topics]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [courses, query, track, level, duration]);

  const isFiltered = query !== "" || track !== ALL || level !== ALL || duration !== ALL;

  const reset = () => {
    setQuery("");
    setTrack(ALL);
    setLevel(ALL);
    setDuration(ALL);
    if (params.size > 0) router.replace("/courses", { scroll: false });
  };

  return (
    <div>
      <form
        role="search"
        aria-label="Filter courses"
        onSubmit={(e) => e.preventDefault()}
        className="grid gap-4 rounded-3xl border bg-card p-5 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]"
      >
        <div className="space-y-1.5">
          <Label htmlFor="course-search" className="eyebrow">
            Search
          </Label>
          <div className="relative">
            <Search
              aria-hidden
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              id="course-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Title, topic or instructor"
              className="bg-background pl-9"
            />
          </div>
        </div>
        <FilterSelect
          id="filter-track"
          label="Track"
          value={track}
          onChange={setTrack}
          options={TRACKS.map((t) => ({ value: t, label: t }))}
        />
        <FilterSelect
          id="filter-level"
          label="Level"
          value={level}
          onChange={setLevel}
          options={LEVELS.map((l) => ({ value: l, label: l }))}
        />
        <FilterSelect
          id="filter-duration"
          label="Duration"
          value={duration}
          onChange={setDuration}
          options={DURATIONS}
        />
      </form>

      <div className="mt-6 flex min-h-9 items-center justify-between gap-4">
        <p className="font-mono text-sm text-muted-foreground" aria-live="polite">
          {filtered.length} of {courses.length} courses
        </p>
        {isFiltered && (
          <Button variant="ghost" size="sm" onClick={reset}>
            <X aria-hidden />
            Clear filters
          </Button>
        )}
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:[&>li]:h-[31rem]">
          {filtered.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4 rounded-3xl border border-dashed px-6 py-16 text-center">
          <p className="font-display text-4xl">No courses match those filters.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {courses.length === 0
              ? "The catalogue is empty. Publish a course from the teacher portal to see it here."
              : "Try a broader search, or clear the filters to see the whole catalogue."}
          </p>
          {isFiltered && (
            <Button variant="outline" className="mt-6" onClick={reset}>
              Clear filters
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
