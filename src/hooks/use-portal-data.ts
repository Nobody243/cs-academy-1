"use client";

import { useSyncExternalStore } from "react";
import { useMutation, useQuery, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import { toast } from "sonner";
import { usePortalUser } from "@/components/portal/portal-context";
import { getBrowserData } from "@/lib/data/browser";
import type { DataSource } from "@/lib/data/types";

/**
 * Query hooks for the portals. Every read and write goes through the
 * DataSource returned by `getBrowserData()`, so components never know
 * whether they are talking to Supabase or to the demo store.
 */
const noopSubscribe = () => () => {};

/** False on the server and during hydration, true from the first client render after it. */
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

function usePortalQuery<T>(
  key: string[],
  read: (data: DataSource, userId: string) => Promise<T>,
): UseQueryResult<T> {
  const user = usePortalUser();
  const hydrated = useHydrated();
  const query = useQuery({
    queryKey: ["portal", user.id, ...key],
    queryFn: () => read(getBrowserData(), user.id),
  });
  // The server always renders the loading state. If another component has
  // already filled the cache before this one hydrates, report "pending" for
  // the hydration pass so the markup matches, then show the cached data.
  if (!hydrated && query.status !== "pending") {
    return {
      ...query,
      data: undefined,
      error: null,
      status: "pending",
      isPending: true,
      isLoading: true,
      isSuccess: false,
      isError: false,
    } as unknown as UseQueryResult<T>;
  }
  return query;
}

/** Mutation that refreshes all portal data on success and reports errors. */
export function usePortalMutation<TInput, TResult = void>(
  write: (data: DataSource, userId: string, input: TInput) => Promise<TResult>,
  successMessage?: string,
) {
  const user = usePortalUser();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: TInput) => write(getBrowserData(), user.id, input),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["portal"] });
      if (successMessage) toast.success(successMessage);
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Something went wrong."),
  });
}

export const useProfile = () => usePortalQuery(["profile"], (d, id) => d.getProfile(id));

// Student
export const useEnrolledCourses = () =>
  usePortalQuery(["enrolled"], (d, id) => d.listEnrolledCourses(id));
export const useCoursePlayer = (slug: string) =>
  usePortalQuery(["player", slug], (d, id) => d.getCoursePlayer(id, slug));
export const useStudentAssignments = () =>
  usePortalQuery(["student-assignments"], (d, id) => d.listStudentAssignments(id));
export const useStudentSchedule = () =>
  usePortalQuery(["student-schedule"], (d, id) => d.listStudentSchedule(id));

// Teacher
export const useTeacherCourses = () =>
  usePortalQuery(["teacher-courses"], (d, id) => d.listTeacherCourses(id));
export const useTeacherCourse = (courseId: string) =>
  usePortalQuery(["teacher-course", courseId], (d, id) => d.getTeacherCourse(id, courseId));
export const useRoster = (courseId: string) =>
  usePortalQuery(["roster", courseId], (d, id) => d.listRoster(id, courseId));
export const useTeacherAssignments = () =>
  usePortalQuery(["teacher-assignments"], (d, id) => d.listTeacherAssignments(id));
export const useTeacherSubmissions = () =>
  usePortalQuery(["teacher-submissions"], (d, id) => d.listTeacherSubmissions(id));
export const useTeacherSchedule = () =>
  usePortalQuery(["teacher-schedule"], (d, id) => d.listTeacherSchedule(id));
