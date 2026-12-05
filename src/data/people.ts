import type { Role } from "@/lib/data/types";

/**
 * Sample people. Every name, email address and biography in this file is
 * fictional and exists only to make the demo look populated.
 */
export interface SeedPerson {
  id: string;
  name: string;
  email: string;
  role: Role;
  headline: string;
  bio: string;
  expertise: string[];
}

export const DEMO_STUDENT_ID = "s-sam";
export const DEMO_TEACHER_ID = "t-mara";

export const seedPeople: SeedPerson[] = [
  {
    id: "t-mara",
    name: "Mara Lindqvist",
    email: "mara.lindqvist@csacademy.example",
    role: "teacher",
    headline: "Algorithms and operating systems",
    bio: "Teaches the algorithms sequence and the operating systems course. Likes problems that fit on one whiteboard and proofs that fit on half of one.",
    expertise: ["Algorithms", "Operating systems", "C"],
  },
  {
    id: "t-idris",
    name: "Idris Calloway",
    email: "idris.calloway@csacademy.example",
    role: "teacher",
    headline: "Web engineering",
    bio: "Runs the web engineering track, from semantic HTML through to deploying a typed full-stack application. Reviews every capstone pull request personally.",
    expertise: ["TypeScript", "React", "HTTP", "Accessibility"],
  },
  {
    id: "t-priya",
    name: "Priya Nandakumar",
    email: "priya.nandakumar@csacademy.example",
    role: "teacher",
    headline: "Statistics and machine learning",
    bio: "Leads the data track. Insists that every model is checked against a sensible baseline before anyone is allowed to call it good.",
    expertise: ["Python", "Statistics", "Machine learning"],
  },
  {
    id: "t-tobias",
    name: "Tobias Reinholt",
    email: "tobias.reinholt@csacademy.example",
    role: "teacher",
    headline: "Application and network security",
    bio: "Teaches security by having students break deliberately vulnerable software in a lab, then write the patch and the incident report.",
    expertise: ["Web security", "Cryptography", "Threat modelling"],
  },
  {
    id: "t-lucia",
    name: "Lucia Ferreyra",
    email: "lucia.ferreyra@csacademy.example",
    role: "teacher",
    headline: "Databases and distributed systems",
    bio: "Covers storage from a single SQL table up to replicated logs. Believes a good schema is the cheapest performance optimisation there is.",
    expertise: ["SQL", "PostgreSQL", "Distributed systems"],
  },
  {
    id: "t-kenji",
    name: "Kenji Morioka",
    email: "kenji.morioka@csacademy.example",
    role: "teacher",
    headline: "Introductory programming",
    bio: "Teaches the first course most students take. Specialises in the moment a loop finally makes sense.",
    expertise: ["Python", "Programming fundamentals", "Testing"],
  },
  {
    id: "s-sam",
    name: "Sam Avery",
    email: "sam.avery@students.csacademy.example",
    role: "student",
    headline: "Second-term student",
    bio: "Working through the foundations and web engineering tracks.",
    expertise: [],
  },
  ...[
    ["s-bea", "Bea Calder"],
    ["s-dmitri", "Dmitri Vasko"],
    ["s-hana", "Hana Oyelaran"],
    ["s-jonas", "Jonas Elwood"],
    ["s-meilin", "Mei-Lin Draper"],
    ["s-rafael", "Rafael Quint"],
    ["s-tess", "Tess Marlow"],
    ["s-yusuf", "Yusuf Bellamy"],
  ].map(
    ([id, name]): SeedPerson => ({
      id,
      name,
      email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@students.csacademy.example`,
      role: "student",
      headline: "Student",
      bio: "",
      expertise: [],
    }),
  ),
];
