import Link from "next/link";
import { Logo } from "@/components/logo";
import { site } from "@/data/site";

const columns = [
  {
    title: "Learn",
    links: [
      { href: "/courses", label: "Course catalogue" },
      { href: "/instructors", label: "Instructors" },
      { href: "/#webinars", label: "Webinars" },
    ],
  },
  {
    title: "Academy",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Portals",
    links: [
      { href: "/auth/signin", label: "Sign in" },
      { href: "/student", label: "Student portal" },
      { href: "/teacher", label: "Teacher portal" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-4 text-sm text-muted-foreground">{site.demoNotice}</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="eyebrow">{column.title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t">
        <p className="container py-4 font-mono text-xs text-muted-foreground">
          Built with Next.js, Tailwind CSS, shadcn/ui and Supabase.
        </p>
      </div>
    </footer>
  );
}
