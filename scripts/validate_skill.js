#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
