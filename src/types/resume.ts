import { z } from "zod";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import { dirname } from "path";

const SkillsSchema = z.object({
  languages: z.array(z.string()),
  frontend: z.array(z.string()),
  backend: z.array(z.string()),
  databasesAndCloud: z.array(z.string()),
  tools: z.array(z.string()),
  other: z.array(z.string()),
});

const ExperienceSchema = z.object({
  role: z.string(),
  company: z.string(),
  location: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  bullets: z.array(z.string()),
});

const ProjectSchema = z.object({
  name: z.string(),
  techStack: z.array(z.string()),
  linkLabel: z.string().optional(), // e.g. "Live Website", "Github Repo"
  linkUrl: z.string().optional(),
  bullets: z.array(z.string()),
});

const EducationSchema = z.object({
  institution: z.string(),
  degree: z.string(),
  startDate: z.string(),
  endDate: z.string(),
  coursework: z.array(z.string()).optional(),
});

export const ResumeSchema = z.object({
  meta: z.object({
    name: z.string(),
    location: z.string(),
    email: z.string(),
    phone: z.string(),
    website: z.string().optional(),
    linkedin: z.string().optional(),
    github: z.string().optional(),
  }),
  skills: SkillsSchema,
  experience: z.array(ExperienceSchema),
  projects: z.array(ProjectSchema),
  education: z.array(EducationSchema),
});

export type Resume = z.infer<typeof ResumeSchema>;
export type Experience = z.infer<typeof ExperienceSchema>;
export type Project = z.infer<typeof ProjectSchema>;
export type Skills = z.infer<typeof SkillsSchema>;
export type Education = z.infer<typeof EducationSchema>;

const RESUME_PATH = "./data/resume.json";

export function loadResume(): Resume {
  const raw = readFileSync(RESUME_PATH, "utf-8");
  return ResumeSchema.parse(JSON.parse(raw));
}

export function saveResume(resume: Resume, path = RESUME_PATH): void {
  const dir = dirname(path);
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
  }
  writeFileSync(path, JSON.stringify(resume, null, 2));
}
