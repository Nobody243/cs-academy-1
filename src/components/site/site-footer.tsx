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
        <p className="container flex flex-wrap justify-between gap-x-8 gap-y-1 py-4 font-mono text-xs text-muted-foreground">
          <span>Built with Next.js, Tailwind CSS, shadcn/ui and Supabase.</span>
          <span>Photography from Unsplash.</span>
        </p>
      </div>
      <div aria-hidden className="overflow-hidden">
        <p className="display -mb-[0.2em] select-none whitespace-nowrap text-center text-[19vw] leading-none text-foreground/[0.07]">
          CS Academy
        </p>
      </div>
    </footer>
  );
}
