"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, LogOut, RotateCcw } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { usePortalMutation, useProfile } from "@/hooks/use-portal-data";
import { signOut } from "@/lib/auth/actions";
import { clearBrowserDemoState } from "@/lib/data/demo-state";
import type { ProfileInput } from "@/lib/data/types";
import { usePortalUser } from "./portal-context";
import { ErrorState, PageHeading } from "./states";

const schema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  headline: z.string().trim().max(80, "Keep it under 80 characters."),
  bio: z.string().trim().max(600, "Keep it under 600 characters."),
});

function ProfileForm() {
  const profile = useProfile();
  const save = usePortalMutation<ProfileInput>(
    (d, id, input) => d.updateProfile(id, input),
    "Profile saved.",
  );
  const form = useForm<ProfileInput>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", headline: "", bio: "" },
  });

  const data = profile.data;
  useEffect(() => {
    if (data) form.reset({ name: data.name, headline: data.headline, bio: data.bio });
  }, [data, form]);

  if (profile.isPending) return <Skeleton className="h-72 w-full" />;
  if (profile.isError) {
    return <ErrorState error={profile.error} onRetry={() => profile.refetch()} />;
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((values) => save.mutate(values))}
        className="space-y-5"
        noValidate
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Display name</FormLabel>
                <FormControl>
                  <Input autoComplete="name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="space-y-2">
            <Label htmlFor="profile-email">Email</Label>
            <Input id="profile-email" value={data?.email ?? ""} readOnly disabled />
            <p className="text-[0.8rem] text-muted-foreground">Email cannot be changed here.</p>
          </div>
        </div>
        <FormField
          control={form.control}
          name="headline"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Headline</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormDescription>A short line shown next to your name.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormControl>
                <Textarea rows={4} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={save.isPending || !form.formState.isDirty}>
          {save.isPending && <Loader2 aria-hidden className="animate-spin" />}
          Save changes
        </Button>
      </form>
    </Form>
  );
}

export function SettingsPage() {
  const user = usePortalUser();
  const { theme, setTheme } = useTheme();

  const resetDemo = () => {
    clearBrowserDemoState();
    window.location.reload();
  };

  return (
    <>
      <PageHeading title="Settings" description="Your profile and preferences." />
      <div className="max-w-3xl space-y-6">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>
              {user.role === "student"
                ? "How you appear to your instructors."
                : "How you appear to students and on the instructors page."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProfileForm />
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Choose a colour theme for this device.</CardDescription>
          </CardHeader>
          <CardContent className="max-w-xs space-y-2">
            <Label htmlFor="theme">Theme</Label>
            <Select value={theme ?? "system"} onValueChange={setTheme}>
              <SelectTrigger id="theme">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="system">Match system</SelectItem>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Session</CardTitle>
            <CardDescription>
              {user.isDemo
                ? "You are using a demo persona. Your changes live in this browser's storage and expire after a week."
                : `Signed in as ${user.email}.`}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            {user.isDemo && (
              <Button variant="outline" onClick={resetDemo}>
                <RotateCcw aria-hidden />
                Reset demo data
              </Button>
            )}
            <Button variant="outline" onClick={() => void signOut()}>
              <LogOut aria-hidden />
              {user.isDemo ? "Exit demo" : "Sign out"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
