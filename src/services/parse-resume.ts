// src/core/llm.ts
import ollama from "ollama";
import { ResumeSchema, type Resume } from "../types/resume";

export async function extractResumeFromText(rawText: string): Promise<Resume> {
  const schemaDescription = `
{
  "meta": { "name": string, "location": string, "email": string, "phone": string, "website"?: string, "linkedin"?: string, "github"?: string },
  "skills": { "languages": string[], "frontend": string[], "backend": string[], "databasesAndCloud": string[], "tools": string[], "other": string[] },
  "experience": [{ "role": string, "company": string, "location": string, "startDate": string, "endDate": string, "bullets": string[] }],
  "projects": [{ "name": string, "techStack": string[], "linkLabel"?: string, "linkUrl"?: string, "bullets": string[] }],
  "education": [{ "institution": string, "degree": string, "startDate": string, "endDate": string, "coursework"?: string[] }]
}`;

  const response = await ollama.chat({
    model: "ministral-3:3b",
    format: "json",
    messages: [
      {
        role: "system",
        content: `You extract resume text into structured JSON. Return ONLY valid JSON matching this exact schema, no markdown fences, no preamble, no explanation:\n${schemaDescription}`,
      },
      {
        role: "user",
        content: `Extract this resume into the JSON schema. Do not invent, embellish, or drop any information — only extract what's actually present.\n\nResume text:\n${rawText}`,
      },
    ],
  });

  function nullsToUndefined(obj: any): any {
    if (obj === null) return undefined;
    if (Array.isArray(obj)) return obj.map(nullsToUndefined);
    if (typeof obj === "object" && obj !== null) {
      return Object.fromEntries(
        Object.entries(obj).map(([k, v]) => [k, nullsToUndefined(v)])
      );
    }
    return obj;
  }

  const raw = response.message.content.trim();
  const cleaned = raw.replace(/^```json\s*/i, "").replace(/```\s*$/i, "");

  let parsed: unknown;
  try {
    parsed = JSON.parse(cleaned);
    const sanitized = nullsToUndefined(parsed);
    return ResumeSchema.parse(sanitized);
  } catch (err) {
    throw new Error(`Model did not return valid JSON:\n${raw}`);
  }
}