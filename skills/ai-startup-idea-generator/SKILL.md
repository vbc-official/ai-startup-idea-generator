---
name: ai-startup-idea-generator
description: "Generate and score startup ideas using pain-point validation, market sizing, and MVP experiments. Khám phá và chấm điểm ý tưởng khởi nghiệp theo nỗi đau thị trường và kế hoạch thử nghiệm MVP."
metadata:
  title: "AI Startup Idea Generator"
  group: "Global Bilingual"
  target_users: "Founders, Entrepreneurs / Người khởi nghiệp, Nhà sáng lập"
  menu_categories: ["Business", "New Skills"]
  version: "1.0.0"
---

# AI Startup Idea Generator

Discover, stress-test, and rank high-potential startup concepts grounded in real customer pain, willingness to pay, and rapid 48-hour validation experiments.
Khám phá, phản biện và xếp hạng ý tưởng khởi nghiệp dựa trên nỗi đau thực tế của khách hàng, khả năng chi trả và kế hoạch thử nghiệm nhanh trong 48 giờ.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

Activate this skill when the user asks to:
- Brainstorm or narrow down startup, SaaS, AI, or side-hustle business ideas around a specific industry, skill set, or budget.
- Evaluate whether an existing startup concept solves a "Hair-on-Fire" problem or is just a "nice-to-have" vitamin.
- Estimate directional market sizing (TAM/SAM/SOM) and identify who actually pays and why now.
- Design a low-cost 48-hour smoke test or MVP validation experiment before writing production code.
- Compare multiple business opportunities objectively using a structured scoring rubric.

Kích hoạt kỹ năng này khi người dùng muốn:
- Tìm kiếm hoặc sàng lọc ý tưởng khởi nghiệp, sản phẩm SaaS, AI hoặc kinh doanh tinh gọn theo ngành nghề, kỹ năng hoặc ngân sách sẵn có.
- Đánh giá xem ý tưởng hiện tại có giải quyết nỗi đau cấp bách ("Hair-on-Fire") hay chỉ là sản phẩm "có thì tốt" (vitamin).
- Ước lượng quy mô thị trường định hướng (TAM/SAM/SOM) và làm rõ ai là người trả tiền và tại sao lại là thời điểm này.
- Thiết kế thử nghiệm kiểm chứng nhanh (smoke test / MVP) trong 48 giờ với chi phí thấp trước khi lập trình sản phẩm hoàn chỉnh.
- So sánh khách quan nhiều cơ hội kinh doanh dựa trên bộ tiêu chí chấm điểm rõ ràng.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Collect or infer these inputs before generating ideas:
- **Domain or Trend (Lĩnh vực / Xu hướng)**: Target industry, workflow, or technology shift (default: B2B workflow automation or vertical micro-SaaS if unspecified).
- **Founder Constraints (Nguồn lực sáng lập)**: Available budget, technical skill, time commitment, and unfair advantage (default: solo/small team, lean bootstrap under \$2,000).
- **Target Geography & Market (Thị trường mục tiêu)**: Local (e.g., Vietnam SMEs), regional, or global English-first market (default: match user language).
- **Business Model Preference (Mô hình ưu tiên)**: SaaS subscription, marketplace, productized service, or AI agent (default: B2B/prosumer recurring revenue).
- **Risk Tolerance & Horizon (Khẩu vị rủi ro)**: Quick cash-flow micro-startup vs. venture-scale play (default: capital-efficient, revenue-first).
- **Exclusion Criteria (Tiêu chí loại trừ)**: Markets or models to avoid, such as regulated fintech, hardware manufacturing, or ad-supported consumer apps.

If the user gives a broad prompt like "give me 5 AI startup ideas", apply smart defaults, state assumptions clearly in 2-3 bullets, and proceed immediately instead of stalling with a long questionnaire.

### Edge-Case Handling (Xử lý tình huống đặc biệt)
- **User already has one idea**: Skip broad brainstorming; run the 5-axis scorecard and 48-hour validation plan directly on their concept plus 2 adjacent variations.
- **Zero technical skills**: Prioritize no-code concierge MVPs (Notion, Airtable, Zapier, Typeform) over custom software builds.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Hair-on-Fire Problem Discovery (Xác định nỗi đau cấp bách)**:
   - Pinpoint specific, frequent, costly, or urgent problems where users currently rely on messy spreadsheets, manual labor, or expensive agencies.
   - Reject vague ideas; tie every concept to a concrete job-to-be-done and measurable cost of inaction (hours wasted, revenue leaked, or compliance penalties).
   - Distinguish true painkillers (must-have today) from vitamins (nice-to-have someday).

2. **Who Pays & Why Now Analysis (Phân tích người trả tiền & thời điểm vàng)**:
   - Separate the *end user* from the *economic buyer* (the person with budget authority).
   - Identify the exact timing catalyst ("Why Now"): new regulation, API/AI capability jump, platform shift, or labor cost spike.
   - Verify whether the buyer already spends money on a broken alternative (existing budget line item).

3. **Idea Generation & 5-Axis Scorecard (Sinh ý tưởng & Chấm điểm 5 trục)**:
   - Generate 3 to 5 distinct, non-overlapping concepts.
   - Score each idea from 1 to 10 across 5 axes:
     1. **Pain Urgency (Mức độ cấp bách)**: Hair-on-Fire vs. mild inconvenience.
     2. **Willingness to Pay (Khả năng chi trả)**: Clear ROI or budget line item.
     3. **Distribution & Reach (Kênh tiếp cận)**: Ease of reaching the first 100 buyers.
     4. **Build Feasibility (Tính khả thi triển khai)**: Speed to a working v1 with current resources.
     5. **Defensibility / Moat (Lợi thế bảo vệ)**: Data lock-in, workflow embedding, or network effects.

4. **Directional Market Sizing & Unit Economics Check (Ước lượng thị trường & Kinh tế đơn vị)**:
   - Provide bottom-up sanity math for SOM (e.g., reachable customers x annual contract value) rather than inflated top-down percentages.
   - Flag the single biggest assumption that could kill the business (distribution risk, platform dependency, or switching friction).

5. **48-Hour Smoke-Test / MVP Validation Plan (Kế hoạch kiểm chứng MVP 48 giờ)**:
   - For the top-ranked idea, define a concrete 48-hour experiment (landing page + waitlist, cold outreach to 20 buyers, concierge MVP, or pre-order).
   - Specify exact pass/fail thresholds (e.g., >= 15% reply rate or >= 3 paid deposits).

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Deliver the response in this structured order:
1. **Assumptions & Framing (Giả định & Khung phân tích)**: Brief summary of founder constraints, target market, and applied defaults.
2. **Idea Comparison Scorecard (Bảng chấm điểm so sánh 5 trục)**: Markdown table comparing all generated ideas across the 5 scoring axes and total score (/50).
3. **Deep-Dive Cards (Phân tích chi tiết từng ý tưởng)**:
   - Problem & Hair-on-Fire trigger (Nỗi đau & Tác nhân kích hoạt)
   - Who Pays & Why Now (Người trả tiền & Thời điểm vàng)
   - Solution & Revenue Model (Giải pháp & Mô hình giá tham chiếu)
   - Bottom-up SOM sanity check & Key Risk (Quy mô SOM thực tế & Rủi ro chính)
4. **Recommended Top Pick & 48-Hour Validation Plan (Ý tưởng ưu tiên & Kế hoạch thử nghiệm 48 giờ)**:
   - Step-by-step Hour 0-12, Hour 12-24, Hour 24-48 checklist
   - Clear Go / Pivot / Kill criteria (Tiêu chí Đi tiếp / Chuyển hướng / Dừng)

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify every output against these standards before finalizing:
- [ ] Every idea identifies a concrete buyer with budget, not just "everyone" or "businesses".
- [ ] "Why Now" cites a specific market, tech, or regulatory shift rather than generic hype.
- [ ] All 5 scorecard axes are scored with brief, objective justification (no inflated 10/10s across the board).
- [ ] Market sizing uses bottom-up math (target count x price), not unverified macro claims.
- [ ] The 48-hour smoke test requires zero heavy engineering and includes a numeric Go/No-Go threshold.
- [ ] No fabricated statistics or fake competitor claims are presented as verified facts.
- [ ] Formatting and bilingual templates align with [references/templates.md](./references/templates.md).
