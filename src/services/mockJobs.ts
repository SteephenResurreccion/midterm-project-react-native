import { Job } from "../models/job";

export const mockJobs: Job[] = [
  {
    id: "mock-1",
    title: "Project Manager",
    companyName: "Dulcedo",
    workModel: "Hybrid",
    jobType: "Full time",
    mainCategory: "Operations",
    minSalary: 70000,
    maxSalary: 80000,
    currency: "CAD",
    locations: ["Toronto", "Montreal"],
    tags: ["Planning", "Operations", "Leadership"],
    description:
      "• Own day-to-day delivery of AI image/video projects across timelines.\n• Build project plans with milestones, reviews, and definition of done.\n• Lead client updates and feedback to drive next steps.\n• Run internal sessions with creative and production teams to unblock work.\n• Keep briefs, notes, trackers, and handoff documents organized.",
  },
  {
    id: "mock-2",
    title: "UI/UX Designer",
    companyName: "Instapage",
    workModel: "Remote",
    jobType: "Full time",
    mainCategory: "Design",
    minSalary: 60000,
    maxSalary: 90000,
    currency: "USD",
    locations: ["Worldwide"],
    tags: ["Figma", "Product Design", "Research"],
    description:
      "• Design clean, user-centered product flows for web and mobile.\n• Build polished interfaces and reusable design systems.\n• Collaborate with product and engineering teams to ship elegant features.\n• Improve usability through testing, iteration, and visual refinement.",
  },
  {
    id: "mock-3",
    title: "Frontend Developer",
    companyName: "Tour Studio",
    workModel: "On site",
    jobType: "Full time",
    mainCategory: "Engineering",
    minSalary: 50000,
    maxSalary: 75000,
    currency: "USD",
    locations: ["New York"],
    tags: ["React", "TypeScript", "UI Systems"],
    description:
      "• Build and maintain responsive frontend interfaces.\n• Create reusable components and improve visual consistency.\n• Optimize performance and code quality across the product.\n• Work closely with designers to deliver production-ready UI.",
  },
];