"use client";

import {
  BookOpen,
  CalendarDays,
  ArrowLeftRight,
  ClipboardCheck,
  ClipboardList,
  ExternalLink,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/logo";
import { InitialsAvatar } from "@/components/site/initials-avatar";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { useProfile } from "@/hooks/use-portal-data";
import { signInDemo, signOut } from "@/lib/auth/actions";
import type { SessionUser } from "@/lib/data/types";
import { PortalUserProvider } from "./portal-context";

type Portal = "student" | "teacher";

const navigation: Record<Portal, { href: string; label: string; icon: LucideIcon }[]> = {
  student: [
    { href: "/student", label: "Overview", icon: LayoutDashboard },
    { href: "/student/courses", label: "My courses", icon: BookOpen },
    { href: "/student/assignments", label: "Assignments", icon: ClipboardList },
    { href: "/student/grades", label: "Grades", icon: GraduationCap },
    { href: "/student/schedule", label: "Schedule", icon: CalendarDays },
    { href: "/student/settings", label: "Settings", icon: Settings },
  ],
  teacher: [
    { href: "/teacher", label: "Overview", icon: LayoutDashboard },
    { href: "/teacher/courses", label: "My courses", icon: BookOpen },
    { href: "/teacher/assignments", label: "Assignments", icon: ClipboardList },
    { href: "/teacher/grading", label: "Grading queue", icon: ClipboardCheck },
    { href: "/teacher/schedule", label: "Schedule", icon: CalendarDays },
    { href: "/teacher/settings", label: "Settings", icon: Settings },
  ],
};

function isActive(pathname: string, href: string, portal: Portal) {
  return href === `/${portal}` ? pathname === href : pathname.startsWith(href);
}

function PortalNav({ portal }: { portal: Portal }) {
  const pathname = usePathname();
  const { setOpenMobile } = useSidebar();

  return (
    <SidebarMenu>
      {navigation[portal].map((item) => {
        const active = isActive(pathname, item.href, portal);
        return (
          <SidebarMenuItem key={item.href}>
            <SidebarMenuButton asChild isActive={active} tooltip={item.label}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpenMobile(false)}
              >
                <item.icon aria-hidden />
                <span>{item.label}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        );
      })}
    </SidebarMenu>
  );
}

function UserMenu({ user, portal }: { user: SessionUser; portal: Portal }) {
  const profile = useProfile();
  const name = profile.data?.name || user.name;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
          <InitialsAvatar name={name} className="size-8" />
          <span className="grid flex-1 text-left leading-tight">
            <span className="truncate text-sm font-medium">{name}</span>
            <span className="truncate font-mono text-[11px] capitalize text-muted-foreground">
              {user.isDemo ? `demo ${user.role}` : user.role}
            </span>
          </span>
        </SidebarMenuButton>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" className="w-60">
        <DropdownMenuLabel className="font-normal">
          <span className="block text-sm font-medium">{name}</span>
          <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={`/${portal}/settings`}>
            <Settings aria-hidden />
            Settings
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/">
            <ExternalLink aria-hidden />
            Public site
          </Link>
        </DropdownMenuItem>
        {user.isDemo ? (
          <DropdownMenuItem
            onSelect={() => {
              const data = new FormData();
              data.set("role", portal === "student" ? "teacher" : "student");
              void signInDemo(data);
            }}
          >
            <ArrowLeftRight aria-hidden />
            Switch to demo {portal === "student" ? "teacher" : "student"}
          </DropdownMenuItem>
        ) : null}
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void signOut()}>
          <LogOut aria-hidden />
          {user.isDemo ? "Exit demo" : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function PortalShell({
  user,
  portal,
  children,
}: {
  user: SessionUser;
  portal: Portal;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const current = navigation[portal].findLast((item) => isActive(pathname, item.href, portal));

  return (
    <PortalUserProvider user={user}>
      <SidebarProvider>
        <Sidebar collapsible="icon">
          <SidebarHeader className="h-14 justify-center border-b px-3">
            <Logo
              href={`/${portal}`}
              className="group-data-[collapsible=icon]:[&>span:last-child]:hidden"
            />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel className="font-mono text-[11px] uppercase tracking-widest">
                {portal} portal
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <PortalNav portal={portal} />
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="border-t">
            <SidebarMenu>
              <SidebarMenuItem>
                <UserMenu user={user} portal={portal} />
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarFooter>
          <SidebarRail />
        </Sidebar>

        <SidebarInset>
          <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b bg-background/95 px-4 backdrop-blur">
            <SidebarTrigger aria-label="Toggle navigation" />
            <Separator orientation="vertical" className="h-5" />
            <p className="truncate font-mono text-xs text-muted-foreground">
              <span className="capitalize">{portal}</span>
              <span className="mx-2 text-border">/</span>
              <span className="text-foreground">{current?.label ?? "Overview"}</span>
            </p>
            <div className="ml-auto flex items-center gap-2">
              {user.isDemo && (
                <Badge
                  variant="outline"
                  className="hidden shrink-0 rounded-sm font-mono font-normal lg:inline-flex"
                  title="Sample data. Changes are stored in this browser only."
                >
                  Demo data · saved in this browser
                </Badge>
              )}
              <ThemeToggle />
            </div>
          </header>
          <main id="main" className="mx-auto w-full min-w-0 max-w-6xl flex-1 px-4 py-8 sm:px-8 sm:py-10">
            {children}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </PortalUserProvider>
  );
}
