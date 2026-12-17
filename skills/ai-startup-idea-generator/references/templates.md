# Templates & Examples: AI Startup Idea Generator

## 1. English Example: 5-Axis Idea Scorecard & 48-Hour Validation Plan

**Context & Assumptions**: Solo technical founder, \$1,500 bootstrap budget, B2B workflow automation, US/Global market.

### Scorecard Comparison

| Idea | Pain (1-10) | Pay (1-10) | Reach (1-10) | Build (1-10) | Moat (1-10) | Total (/50) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **A. Freight Invoice Audit Bot** | 9 | 9 | 7 | 8 | 7 | **40** |
| **B. Dental Clinic No-Show SMS** | 7 | 7 | 8 | 9 | 5 | **36** |
| **C. AI Podcast Clip Editor** | 5 | 5 | 6 | 8 | 3 | **27** |

### Top Pick Deep-Dive: Freight Invoice Audit Bot
- **Hair-on-Fire Problem**: Mid-sized e-commerce shippers lose 2-5% of freight spend to carrier billing errors (duplicate surcharges, wrong dimensions) because staff approve PDF invoices manually.
- **Who Pays & Why Now**: VP of Operations / Controller (clear cost-recovery budget). Multimodal PDF-to-JSON extraction now hits >98% accuracy at <\$0.02/invoice.
- **Pricing & Bottom-Up SOM**: \$299/month or 20% of recovered overcharges. Targeting 300 mid-market 3PLs in Year 1 = \$1.07M ARR ceiling.
- **Key Risk**: Carriers disputing automated audit claims; shippers hesitant to share ERP credentials.

### 48-Hour Smoke-Test Plan
- **Hour 0-12**: Build a 1-page Carrd site ("Upload 50 past carrier PDFs, get a free overcharge audit in 24h").
- **Hour 12-24**: Send 25 personalized LinkedIn/email messages to Supply Chain Managers at 20-200 person DTC brands.
- **Hour 24-48**: Manually audit the first 2 batches using an LLM script to verify real overcharge rates.
- **Go / No-Go Threshold**: >= 4 replies requesting an audit AND >= 2% average billing error found.
- **Pivot Trigger**: If <2% billing errors are found, pivot to automated freight-rate benchmarking before booking.

---

## 2. Ví dụ Tiếng Việt: Bảng chấm điểm ý tưởng & Kế hoạch kiểm chứng 48 giờ

**Bối cảnh & Giả định**: Nhóm 2 người (1 Dev, 1 Sale), vốn dưới 30 triệu VND, thị trường SME Việt Nam.

### Bảng chấm điểm 5 trục

| Ý tưởng | Nỗi đau | Chi trả | Tiếp cận | Khả thi | Bảo vệ | Tổng (/50) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Trợ lý đối soát COD đa sàn** | 9 | 8 | 8 | 8 | 7 | **40** |
| **2. Tạo menu QR tích hợp Zalo OA** | 6 | 6 | 7 | 9 | 4 | **32** |
| **3. App nhắc lịch tiêm thú cưng** | 5 | 4 | 6 | 8 | 4 | **27** |

### Phân tích ý tưởng ưu tiên: Trợ lý đối soát COD đa sàn
- **Nỗi đau cấp bách**: Chủ shop bán 300-2.000 đơn/ngày trên Shopee, TikTok Shop, Giao Hàng Nhanh mất 4-6 tiếng/tuần đối soát file Excel và thường bỏ sót đơn hoàn không về kho.
- **Ai trả tiền & Tại sao lúc này**: Chủ shop hoặc Kế toán trưởng (tiết kiệm ngay tiền thất thoát và nhân sự). Doanh số TikTok Shop tăng mạnh khiến độ lệch phí sàn và phí vận chuyển phức tạp hơn hẳn 2 năm trước.
- **Mô hình giá & SOM ước tính**: 499.000 VND/tháng/shop. Tiếp cận 1.000 shop vừa trong 12 tháng = ~6 tỷ VND doanh thu năm.
- **Rủi ro lớn nhất**: Các sàn thay đổi cấu trúc file xuất Excel định kỳ.

### Kế hoạch thử nghiệm 48 giờ (Không cần viết App)
- **Giờ 0-12**: Tạo form Google + trang giới thiệu ngắn trên Notion: "Gửi 2 file Excel đơn hàng & đối soát COD, nhận báo cáo lệch tiền trong 4 giờ".
- **Giờ 12-24**: Đăng bài chia sẻ case study mẫu vào 5 cộng đồng chủ shop thương mại điện tử và nhắn trực tiếp 15 chủ shop quen.
- **Giờ 24-48**: Dùng script Python xử lý thủ công cho 3-5 shop đầu tiên, phỏng vấn mức độ sẵn sàng trả 499k/tháng.
- **Ngưỡng Go / Pivot**: Có >= 5 shop gửi file thật và >= 2 shop đồng ý đặt cọc dùng thử tháng đầu.
- **Tiêu chí dừng (Kill)**: Nếu chủ shop cho rằng phần mềm bán hàng hiện tại đã đủ dùng và không có đơn lệch quá 500k/tháng.

### Quick Scoring Rubric (Thang điểm tham chiếu)
- **8-10**: Urgent weekly pain, proven budget, reachable in 48h, strong workflow lock-in.
- **5-7**: Real problem but crowded market or slower sales cycle.
- **1-4**: Vitamin/nice-to-have, unclear buyer, or heavy upfront build required.

### Bilingual Output Checklist (Danh sách kiểm tra nhanh)
- **Buyer Clarity**: Named role with budget authority (e.g., VP Ops, Chủ shop COD).
- **Why Now**: Concrete catalyst within the last 12-24 months.
- **48h Test**: Zero-code or low-code experiment with numeric Go/No-Go threshold.
