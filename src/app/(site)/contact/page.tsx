import type { Metadata } from "next";
import { ContactForm } from "@/components/site/contact-form";
import { PageHeader } from "@/components/site/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { scenes } from "@/data/media";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact form for the CS Academy demo.",
};

const details = [
  ["Admissions", "admissions@csacademy.example"],
  ["Student support", "support@csacademy.example"],
  ["Office hours", "Mon to Fri, 09:00 to 17:00 UTC"],
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Contact"
        title="Get in touch."
        mark="in touch."
        image={scenes.writing}
        description="A working, validated contact form. Because this is a demo, submissions are not sent or stored."
      />
      <section className="container grid gap-10 py-10 sm:py-14 lg:grid-cols-[1.4fr_1fr]">
        <Card className="rounded-3xl shadow-none">
          <CardContent className="p-6 sm:p-8">
            <ContactForm />
          </CardContent>
        </Card>
        <div>
          <h2 className="eyebrow">Sample contact details</h2>
          <dl className="mt-4 divide-y border-y">
            {details.map(([term, detail]) => (
              <div key={term} className="py-4">
                <dt className="text-sm text-muted-foreground">{term}</dt>
                <dd className="mt-1 font-mono text-sm">{detail}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-muted-foreground">
            These addresses use the reserved <code className="font-mono">.example</code> domain
            and do not receive mail.
          </p>
        </div>
      </section>
    </>
  );
}
