import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-startup-idea-generator",
  "title": "AI Startup Idea Generator - Generate and score startup ideas using pain-point validation, market sizing, and MVP experiments | Khám phá và chấm điểm ý tưởng khởi nghiệp theo nỗi đau thị trường và kế hoạch thử nghiệm MVP",
  "description": "Generate and score startup ideas using pain-point validation, market sizing, and MVP experiments. Khám phá và chấm điểm ý tưởng khởi nghiệp theo nỗi đau thị trường và kế hoạch thử nghiệm MVP. Target: Founders, Entrepreneurs / Người khởi nghiệp, Nhà sáng lập.",
  "prompts": [
    "Brainstorm or narrow down startup, SaaS, AI, or side-hustle business ideas around a specific industry, skill set, or budget",
    "Evaluate whether an existing startup concept solves a \"Hair-on-Fire\" problem or is just a \"nice-to-have\" vitamin",
    "Estimate directional market sizing (TAM/SAM/SOM) and identify who actually pays and why now"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
