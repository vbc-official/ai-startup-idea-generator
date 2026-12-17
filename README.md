# AI Startup Idea Generator

> **EN:** Generate and score startup ideas using pain-point validation, market sizing, and MVP experiments | **VI:** Khám phá và chấm điểm ý tưởng khởi nghiệp theo nỗi đau thị trường và kế hoạch thử nghiệm MVP
> **Target Users / Đối tượng:** Founders, Entrepreneurs / Người khởi nghiệp, Nhà sáng lập | **Group:** Global Bilingual | **Categories:** `Business, New Skills`

Generate and score startup ideas using pain-point validation, market sizing, and MVP experiments. Khám phá và chấm điểm ý tưởng khởi nghiệp theo nỗi đau thị trường và kế hoạch thử nghiệm MVP.

---

## When to Use / Khi nào sử dụng

- Brainstorm or narrow down startup, SaaS, AI, or side-hustle business ideas around a specific industry, skill set, or budget.
- Evaluate whether an existing startup concept solves a "Hair-on-Fire" problem or is just a "nice-to-have" vitamin.
- Estimate directional market sizing (TAM/SAM/SOM) and identify who actually pays and why now.
- Design a low-cost 48-hour smoke test or MVP validation experiment before writing production code.
- Compare multiple business opportunities objectively using a structured scoring rubric.

## Workflow / Quy trình thực hiện

1. **Hair-on-Fire Problem Discovery (Xác định nỗi đau cấp bách)**:
2. **Who Pays & Why Now Analysis (Phân tích người trả tiền & thời điểm vàng)**:
3. **Idea Generation & 5-Axis Scorecard (Sinh ý tưởng & Chấm điểm 5 trục)**:
4. **Pain Urgency (Mức độ cấp bách)**: Hair-on-Fire vs. mild inconvenience.
5. **Willingness to Pay (Khả năng chi trả)**: Clear ROI or budget line item.
6. **Distribution & Reach (Kênh tiếp cận)**: Ease of reaching the first 100 buyers.

## Inside This Skill / Tài liệu bên trong

- [skills/ai-startup-idea-generator/SKILL.md](./skills/ai-startup-idea-generator/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-startup-idea-generator/references/templates.md](./skills/ai-startup-idea-generator/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-startup-idea-generator.git
```

### Antigravity (Plugin)
Copy `ai-startup-idea-generator/` into your plugins directory / Chép thư mục `ai-startup-idea-generator/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-startup-idea-generator\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-startup-idea-generator/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-startup-idea-generator/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-startup-idea-generator/SKILL.md` and bilingual templates in `skills/ai-startup-idea-generator/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Brainstorm or narrow down startup, SaaS, AI, or side-hustle business ideas around a specific industry, skill set, or budget"*
- *"Evaluate whether an existing startup concept solves a "Hair-on-Fire" problem or is just a "nice-to-have" vitamin"*
- *"Estimate directional market sizing (TAM/SAM/SOM) and identify who actually pays and why now"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
