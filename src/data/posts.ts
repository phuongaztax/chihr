import { px } from "@/data/services";

export type CategorySeed = {
  slug: string;
  name: string;
  description: string;
  accent: string;
};

export const categorySeed: CategorySeed[] = [
  { slug: "luat-lao-dong", name: "Luật lao động", description: "Văn bản mới, án lệ, quy trình xử lý tình huống và checklist tuân thủ cho doanh nghiệp Việt.", accent: "forest" },
  { slug: "tien-luong-bao-hiem", name: "Tiền lương & Bảo hiểm", description: "Payroll, thuế thu nhập cá nhân, BHXH – BHYT – BHTN, thang lương và phúc lợi.", accent: "brass" },
  { slug: "tuyen-dung", name: "Tuyển dụng", description: "Nguồn ứng viên, kỹ thuật phỏng vấn, thương lượng lương và onboarding.", accent: "jade" },
  { slug: "quan-tri-nhan-su", name: "Quản trị nhân sự", description: "Đánh giá hiệu suất, khung năng lực, lộ trình kế nhiệm và vận hành phòng nhân sự.", accent: "clay" },
  { slug: "cong-nghe-hr", name: "Công nghệ HR", description: "HRIS, hợp đồng điện tử, tự động hoá chấm công và dữ liệu nhân sự.", accent: "forest" },
  { slug: "van-hoa-doanh-nghiep", name: "Văn hoá doanh nghiệp", description: "Giữ chân người giỏi, truyền thông chính sách, trải nghiệm nhân viên.", accent: "jade" },
];

export type PostSeed = {
  slug: string;
  title: string;
  dek: string;
  excerpt: string;
  content: string;
  coverUrl: string;
  coverCredit: string;
  category: string;
  author: string;
  authorRole: string;
  authorNote: string;
  tags: string[];
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  featured?: boolean;
  pinned?: boolean;
};

export const postSeed: PostSeed[] = [
  {
    slug: "luong-toi-thieu-vung-2027-nghi-dinh-399",
    title: "Từ 01/01/2027, lương tối thiểu vùng tăng theo Nghị định 399/2026: doanh nghiệp cần làm gì?",
    dek: "Vùng I lên 5.700.000 đồng/tháng, kéo theo ngưỡng đóng BHXH, trần BHTN và cả thang lương phải rà soát lại.",
    excerpt:
      "Nghị định 399/2026/NĐ-CP ban hành ngày 02/11/2026 nâng mức lương tối thiểu vùng áp dụng từ 01/01/2027. Bài viết tổng hợp mức mới, danh mục việc phòng nhân sự phải làm trước kỳ đóng đầu năm và các lỗi phổ biến khi điều chỉnh.",
    coverUrl: px(6289029, 1200, 760),
    coverCredit: "Monstera Production / Pexels",
    category: "tien-luong-bao-hiem",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Lương – Bảo hiểm",
    authorNote: "Hơn 12 năm trực tiếp vận hành bảng lương, kê khai BHXH và quyết toán thuế TNCN cho doanh nghiệp 20–3.000 lao động.",
    tags: ["lương tối thiểu vùng", "Nghị định 399/2026", "BHXH 2027"],
    publishedAt: "2026-12-30T08:30:00+07:00",
    readingMinutes: 7,
    featured: true,
    pinned: true,
    content: `Ngày 02/11/2026, Chính phủ ban hành **Nghị định 399/2026/NĐ-CP** quy định mức lương tối thiểu đối với người lao động làm việc theo hợp đồng lao động, thay thế Nghị định 293/2025/NĐ-CP và áp dụng từ ngày **01/01/2027**.

Đây là văn bản có hiệu ứng dây chuyền: không chỉ tiền lương trong hợp đồng, mà cả ngưỡng đóng bảo hiểm xã hội bắt buộc, trần đóng bảo hiểm thất nghiệp, mức trợ cấp thất nghiệp tối đa và nghĩa vụ rà soát thang lương – bảng lương của doanh nghiệp.

## Mức lương tối thiểu mới từ 01/01/2027

| Vùng | Lương tối thiểu tháng | Lương tối thiểu giờ | Mức tăng so với 2026 |
| --- | --- | --- | --- |
| Vùng I | 5.700.000 đ | 27.400 đ | +390.000 đ |
| Vùng II | 5.080.000 đ | 24.400 đ | +350.000 đ |
| Vùng III | 4.450.000 đ | 21.400 đ | +310.000 đ |
| Vùng IV | 4.040.000 đ | 19.400 đ | +340.000 đ |

Địa bàn áp dụng từng vùng được liệt kê tại Phụ lục ban hành kèm nghị định. Doanh nghiệp có đơn vị đóng trên nhiều tỉnh, thành cần tra cứu theo **địa bàn thực tế nơi người lao động làm việc**, không theo trụ sở chính.

## Bốn việc phải hoàn thành trước kỳ đóng bảo hiểm đầu năm

1. **Rà soát danh sách lao động có lương thấp hơn mức mới.** Khoản 1 Điều 4 nghị định yêu cầu mức lương theo công việc hoặc chức danh của người làm đủ thời giờ, hoàn thành định mức không được thấp hơn lương tối thiểu tháng của vùng.
2. **Điều chỉnh tiền lương làm căn cứ đóng BHXH, BHYT, BHTN.** Người lao động đang đóng ở mức sàn cũ buộc phải điều chỉnh từ tháng 01/2027, kèm hồ sơ gửi cơ quan bảo hiểm nơi đơn vị tham gia.
3. **Cập nhật thang lương, bảng lương, nội quy lao động, thoả ước tập thể.** Với doanh nghiệp từ 10 lao động, thang lương sửa đổi phải công khai tại nơi làm việc và đăng ký với cơ quan quản lý lao động.
4. **Tính lại chi phí dự phòng.** Tác động không chỉ là phần chênh lương mà còn 21,5% chi phí doanh nghiệp gánh trên quỹ lương đóng bảo hiểm.

## Trần bảo hiểm thất nghiệp và trợ cấp thất nghiệp thay đổi

Luật Việc làm 2025 (hiệu lực từ 01/01/2026) quy định mức hưởng trợ cấp thất nghiệp hằng tháng bằng **60% bình quân tiền lương 6 tháng đóng gần nhất**, tối đa không quá 5 lần mức lương tối thiểu vùng. Từ 2027, trần hưởng ở Vùng I là **28.500.000 đồng/tháng**. Trần tiền lương làm căn cứ đóng BHTN bằng 20 lần lương tối thiểu vùng, tức **114.000.000 đồng/tháng** tại Vùng I.

> Lưu ý: trần đóng BHXH bắt buộc không nhân theo lương tối thiểu vùng mà bằng 20 lần mức tham chiếu. Vì vậy đừng nhân đôi một con số cho cả ba loại bảo hiểm — đây là lỗi phổ biến nhất trong các file tính lương tự động.

## Ba lỗi khiến doanh nghiệp bị truy thu

- **Gộp phụ cấp không thường xuyên vào lương làm căn cứ đóng.** Chỉ các khoản bổ sung được thỏa thuận trả thường xuyên, ổn định mới thuộc diện chịu bảo hiểm.
- **Kỷ luật lùi ngày.** Điều chỉnh mức đóng nhưng lập quyết định ghi ngày 31/12/2026 để "xin không truy thu". Cơ quan bảo hiểm đối chiếu dữ liệu điện tử và xử lý chậm đóng theo tháng.
- **Bỏ sót địa bàn giáp ranh.** Một số huyện mới lên quận hoặc vùng đô thị loại I được chuyển nhóm vùng, khiến mặt bằng lương tối thiểu cao hơn phòng nhân sự vẫn áp dụng.

## Checklist nhanh cho ngày đầu năm

- [ ] Xuất danh sách lao động có lương đóng dưới mức mới theo từng vùng
- [ ] Lập quyết định điều chỉnh tiền lương làm căn cứ đóng, phát hành trước ngày 10/01
- [ ] Gửi Mẫu D02-LT và danh sách điều chỉnh tới cơ quan BHXH
- [ ] Cập nhật công thức trong file lương/HRIS, chạy thử một kỳ và đối chiếu
- [ ] Thông báo tới người lao động về thay đổi, kèm ví dụ tính cụ thể
- [ ] Rà soát đơn giá hợp đồng outsourcing, dịch vụ bảo vệ, tạp vụ – những gói tính theo lương tối thiểu

Nếu bạn cần một bản mô phỏng tác động ngân sách cho toàn bộ danh sách lao động, đội payroll của Chị HR cung cấp miễn phí cho doanh nghiệp dưới 100 nhân sự trong khuôn khổ chương trình đầu năm.`,
  },
  {
    slug: "quyet-toan-thue-tncn-2026-checklist",
    title: "Quyết toán thuế TNCN 2026: checklist 9 việc phòng nhân sự phải xong trước 31/3/2027",
    dek: "Biểu 5 bậc, giảm trừ 15,5 triệu áp cho cả năm 2026 — kể cả phần thu nhập trước 01/7/2026.",
    excerpt:
      "Hướng dẫn quyết toán thuế thu nhập cá nhân kỳ 2026 theo Luật Thuế TNCN 2025 và Nghị quyết 110/2025/UBTVQH15: ai được quyết toán tại doanh nghiệp, xử lý trường hợp ký nhiều hợp đồng, mẫu tờ khai và hạn nộp.",
    coverUrl: px(6693656, 1200, 760),
    coverCredit: "Tima Miroshnichenko / Pexels",
    category: "tien-luong-bao-hiem",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Lương – Bảo hiểm",
    authorNote: "Hơn 12 năm trực tiếp vận hành bảng lương, kê khai BHXH và quyết toán thuế TNCN cho doanh nghiệp 20–3.000 lao động.",
    tags: ["thuế TNCN", "quyết toán 2026", "giảm trừ gia cảnh"],
    publishedAt: "2026-12-29T09:00:00+07:00",
    readingMinutes: 8,
    featured: true,
    content: `Luật Thuế thu nhập cá nhân 2025 (Luật số 109/2025/QH15) có hiệu lực chung từ 01/7/2026, nhưng riêng quy định về thu nhập từ tiền lương, tiền công của cá nhân cư trú áp dụng **ngay từ kỳ tính thuế năm 2026**. Nghĩa là khi quyết toán vào đầu năm 2027, toàn bộ 12 tháng của năm 2026 được tính theo biểu thuế mới.

## Hai thay đổi lớn nhất

**Giảm trừ gia cảnh (Nghị quyết 110/2025/UBTVQH15):**

| Khoản giảm trừ | Đến kỳ 2025 | Từ kỳ 2026 |
| --- | --- | --- |
| Bản thân người nộp thuế | 11.000.000 đ/tháng | 15.500.000 đ/tháng |
| Mỗi người phụ thuộc | 4.400.000 đ/tháng | 6.200.000 đ/tháng |

**Biểu thuế lũy tiến từng phần rút gọn từ 7 bậc còn 5 bậc:**

| Bậc | Thu nhập tính thuế/tháng | Thuế suất | Tính nhanh |
| --- | --- | --- | --- |
| 1 | Đến 10 triệu | 5% | 5% × TNTT |
| 2 | Trên 10 – 30 triệu | 10% | 10% × TNTT − 0,5 triệu |
| 3 | Trên 30 – 60 triệu | 20% | 20% × TNTT − 3,5 triệu |
| 4 | Trên 60 – 100 triệu | 30% | 30% × TNTT − 9,5 triệu |
| 5 | Trên 100 triệu | 35% | 35% × TNTT − 14,5 triệu |

Với người độc thân, ngưỡng lương bắt đầu phát sinh thuế xê dịch từ khoảng 12,3 triệu lên **17,3 triệu đồng/tháng**; một người có một phụ thuộc là khoảng 24,2 triệu.

## Checklist 9 việc trước hạn 31/3/2027

1. Rà soát danh sách **người phụ thuộc đã cấp mã số thuế** tính giảm trừ. Đăng ký chậm nhất 31/12/2026 cho người phụ thuộc khác.
2. Xác định ai **ủy quyền quyết toán tại doanh nghiệp**: cá nhân ký hợp đồng từ 3 tháng trở lên và có mặt làm việc tại công ty đủ 183 ngày trở lại.
3. Tách danh sách lao động **nghỉ việc giữa năm**, lao động thời vụ và trường hợp thu nhập dưới ngưỡng — những nhóm này thường tự quyết toán.
4. Tổng hợp thu nhập chịu thuế theo **thời điểm chi trả**. Lương kỳ 12/2025 trả trong tháng 01/2026 thuộc kỳ tính thuế 2026.
5. Kiểm tra các khoản **miễn thuế**: phần tiền lương làm thêm giờ trả cao hơn lương ngày thường, tiền ăn giữa ca trong định mức, công tác phí đúng chế độ.
6. Lập bảng đối chiếu số thuế đã tạm khấu trừ theo biểu mới; phần tạm nộp chênh cao sẽ được **bù trừ hoặc hoàn**.
7. Cấp **chứng từ khấu trừ thuế điện tử** cho lao động không ủy quyền quyết toán.
8. Nộp tờ khai quyết toán mẫu 05/QTT-TNCN kèm phụ lục bảng kê 05-2/BK-QTT-TNCN qua hệ thống điện tử.
9. Lưu hồ sơ tối thiểu 10 năm: bảng lương, bảng chấm công, quyết định thưởng, đăng ký giảm trừ.

## Tình huống hay vấp

**Ký hợp đồng ở hai nơi.** Nguyên tắc giảm trừ: một cá nhân chỉ được tính giảm trừ cho bản thân tại **một nơi** trong cùng thời điểm. Nơi thứ hai khấu trừ 10% (hoặc theo biểu) mà không được trừ giảm trừ, dẫn tới cá nhân phải tự quyết toán tổng hợp.

**Điều chỉnh tăng lương tháng 12 nhưng truy lĩnh tháng 2.** Kỳ tính thuế xác định theo thời điểm chi trả thực tế, không theo kỳ công việc. File lương cần tách dòng "truy lĩnh" để không tính trùng.

**Quỹ phúc lợi chi trả bằng hiện vật.** Phần vượt quá bình quân 1 tháng lương thực tế của người lao động bị tính vào thu nhập chịu thuế — cần đối chiếu quy chế chi tiêu nội bộ trước khi kê khai.

> Sai sót phổ biến nhất chúng tôi gặp khi rà soát là doanh nghiệp giữ nguyên công thức 7 bậc của năm 2025 trong file lương. Với lương 30 triệu, chênh lệch tạm khấu trừ giữa hai biểu có thể lên tới hơn 1 triệu đồng mỗi tháng cho một người.

Nếu bạn cần đối chiếu nhanh số thuế của một mức lương cụ thể theo biểu 5 bậc, hãy dùng [công cụ tính lương và thuế TNCN](/cong-cu/tinh-luong) trên website của chúng tôi.`,
  },
  {
    slug: "nguong-dong-bhxh-2027",
    title: "Ngưỡng đóng BHXH bắt buộc 2027: sàn theo vùng, trần 20 lần mức tham chiếu",
    dek: "Luật BHXH 2024 đã thay đổi hoàn toàn cách xác định tiền lương làm căn cứ đóng. Đây là công thức và ví dụ số.",
    excerpt:
      "Từ 2027, tiền lương làm căn cứ đóng BHXH bắt buộc có sàn là mức tham chiếu và trần bằng 20 lần mức tham chiếu, trong khi BHTN vẫn neo theo lương tối thiểu vùng. Bài viết phân tích ba loại bảo hiểm, ví dụ tính cho mức lương 45 triệu.",
    coverUrl: px(6694570, 1200, 760),
    coverCredit: "Tima Miroshnichenko / Pexels",
    category: "tien-luong-bao-hiem",
    author: "Chị HR",
    authorRole: "Người phụ trách bản tin Lương – Bảo hiểm",
    authorNote: "Hơn 12 năm trực tiếp vận hành bảng lương, kê khai BHXH và quyết toán thuế TNCN cho doanh nghiệp 20–3.000 lao động.",
    tags: ["BHXH 2027", "BHTN", "tỷ lệ đóng"],
    publishedAt: "2026-12-28T08:00:00+07:00",
    readingMinutes: 6,
    content: `Ba loại bảo hiểm bắt buộc hiện nay dùng **ba căn cứ khác nhau** — đây là điểm khiến nhiều file lương sai ở khâu chốt số liệu cuối năm.

## Tỷ lệ đóng hiện hành

| Quỹ | Người lao động | Doanh nghiệp |
| --- | --- | --- |
| Hưu trí & tử tuất (BHXH) | 8% | 14% |
| Ốm đau, thai sản | – | 3% |
| Tai nạn lao động, bệnh nghề nghiệp | – | 0,5% |
| Bảo hiểm y tế | 1,5% | 3% |
| Bảo hiểm thất nghiệp | 1% | 1% |
| **Tổng** | **10,5%** | **21,5%** |

## Cách xác định tiền lương làm căn cứ

- **Sàn BHXH:** theo Điều 31 Luật BHXH 2024, mức tiền lương làm căn cứ đóng không thấp hơn mức tham chiếu và **không cao hơn 20 lần mức tham chiếu**. Với mức tham chiếu 2.530.000 đồng, trần BHXH là **50.600.000 đồng/tháng**.
- **Sàn theo vùng:** với người lao động làm công việc giản đơn nhất trong điều kiện bình thường, tiền lương đóng không thấp hơn lương tối thiểu vùng — từ 2027 lần lượt là 5.700.000 / 5.080.000 / 4.450.000 / 4.040.000 đồng.
- **Trần BHTN:** bằng 20 lần lương tối thiểu **vùng**, tức 114.000.000 đồng/tháng tại Vùng I từ năm 2027.
- **BHYt:** bằng 4,5% mức lương cơ sở… với khu vực doanh nghiệp, căn cứ là chính tiền lương đóng BHXH, do đó trần BHYT bám theo trần BHXH.

## Ví dụ: lương 45 triệu, Vùng I

| Khoản | Căn cứ | Tỷ lệ NLĐ | Số tiền |
| --- | --- | --- | --- |
| BHXH + BHYT | 45.000.000 | 9,5% | 4.275.000 |
| BHTN | 45.000.000 (dưới trần 114 triệu) | 1% | 450.000 |
| **Tổng khấu trừ** | | **10,5%** | **4.725.000** |

Chi phí doanh nghiệp gánh thêm: 21,5% × 45.000.000 = 9.675.000 đồng. Tổng chi phí lao động một tháng: 54.675.000 đồng, chưa kể kinh phí công đoàn 2%.

Nếu cùng người lao động này có thu nhập 80 triệu, phần vượt 50,6 triệu **không phải đóng BHXH** nhưng **vẫn đóng BHTN** (vì trần BHTN Vùng I là 114 triệu). File tính lương cần hai biến căn cứ riêng, không dùng một con số chung.

## Ba thời điểm phải điều chỉnh trong năm

1. Tháng 01 khi nghị định lương tối thiểu vùng có hiệu lực.
2. Khi doanh nghiệp tăng lương, phụ cấp thường xuyên (chậm nhất 10 ngày kể từ ngày quyết định).
3. Khi mức tham chiếu thay đổi theo quyết định của Chính phủ.

## Danh sách hồ sơ điện tử cần gửi

- Tờ khai đơn vị tham gia, điều chỉnh BHXH, BHYT (Mẫu D02-LT)
- Danh sách lao động điều chỉnh tiền lương (Mẫu D07-LT)
- Quyết định tăng lương hoặc phụ lục hợp đồng lao động đính kèm

> Doanh nghiệp chậm đóng từ 30 ngày trở lên bị tính lãi 0,03%/ngày và có thể bị niêm yết danh sách chậm đóng trên cổng thông tin BHXH Việt Nam. Năm 2026, riêng các khách hàng dùng dịch vụ của chúng tôi được nhắc hạn nộp hồ sơ trước 5 ngày làm việc — giúp giảm gần như tuyệt đối tình trạng chậm chốt sổ.`,
  },
  {
    slug: "luat-viec-lam-2025-tro-cap-that-nghiep",
    title: "Luật Việc làm 2025: 5 điểm mới về trợ cấp thất nghiệp người lao động nên đọc trước khi nghỉ việc",
    dek: "Mức hưởng vẫn 60% nhưng căn cứ, thời gian đóng và trách nhiệm thông báo tìm kiếm việc làm đã đổi.",
    excerpt:
      "Luật Việc làm 2025 hiệu lực từ 01/01/2026, sửa nhiều quy định về bảo hiểm thất nghiệp: cách tính 6 tháng đóng gần nhất, mức trần 5 lần lương tối thiểu vùng, mở rộng nhóm được hỗ trợ học nghề.",
    coverUrl: px(5439153, 1200, 760),
    coverCredit: "Tima Miroshnichenko / Pexels",
    category: "luat-lao-dong",
    author: "Chị HR",
    authorRole: "Cố vấn pháp chế lao động",
    authorNote: "11 năm xử lý hồ sơ thanh tra, hoà giải và tranh chấp lao động cho doanh nghiệp tại TP.HCM.",
    tags: ["Luật Việc làm 2025", "trợ cấp thất nghiệp", "BHTN"],
    publishedAt: "2026-12-20T07:30:00+07:00",
    readingMinutes: 6,
    content: `Bảo hiểm thất nghiệp là chế độ mà cả người lao động lẫn phòng nhân sự đều hiểu chậm, và thường chỉ tra cứu khi đã nghỉ việc. Luật Việc làm 2025, hiệu lực từ ngày 01/01/2026, đưa ra năm điều chỉnh đáng chú ý.

## 1. Căn cứ tính lại rõ ràng hơn

Mức hưởng hằng tháng bằng **60% bình quân tiền lương tháng đóng BHTN của 6 tháng gần nhất** trước khi chấm dứt hợp đồng. Điểm mới là cách tính tháng đóng: tháng đóng không liên tục được cộng dồn, tháng lẻ được tính bằng tổng tháng chia 12 làm căn cứ thời gian hưởng.

## 2. Trần hưởng tăng theo lương tối thiểu vùng

Mức hưởng tối đa bằng 5 lần mức lương tối thiểu tháng theo vùng áp dụng tại tháng cuối cùng đóng BHTN. Từ 01/01/2027, trần tương ứng: Vùng I 28,5 triệu; Vùng II 25,4 triệu; Vùng III 22,25 triệu; Vùng IV 20,2 triệu.

## 3. Thời gian hưởng theo tháng đóng

Thời gian đóng từ đủ 12 tháng đến dưới 36 tháng: hưởng 3 tháng. Cứ thêm 12 tháng đóng thì cộng thêm 1 tháng, tối đa 12 tháng. Người lao động nên kiểm tra sổ xác nhận thời gian đóng trước khi quyết định nghỉ việc, bởi giai đoạn thử việc, nghỉ không lương dài ngày thường bị tính sót.

## 4. Mở rộng nhóm hỗ trợ học nghề và tư vấn

Mức hỗ trợ học nghề được nâng theo mặt bằng chi phí đào tạo, đồng thời cho phép hỗ trợ trực tuyến, giúp lao động ở khu công nghiệp tiếp cận khoá học mà không phải nghỉ ca.

## 5. Nghĩa vụ thông báo tìm kiếm việc làm

Người đang hưởng phải thông báo hằng tháng về việc tìm kiếm việc làm theo hình thức đã đăng ký, trong 15 ngày của tháng giữa chu kỳ hưởng. Không thông báo đúng hạn là nguyên nhân phổ biến nhất dẫn tới bị tạm dừng, và nhiều trường hợp bị thu hồi cả tháng đã nhận.

## Doanh nghiệp nên làm gì khi lao động nghỉ việc

- Chốt sổ và **trả sổ bảo hiểm trong 14 ngày làm việc** kể từ ngày chấm dứt hợp đồng (20 ngày với trường hợp đặc biệt).
- Gửi quyết định chấm dứt đúng mẫu, nêu rõ căn cứ pháp lý để người lao động làm hồ sơ hưởng BHTN.
- Cấp bản quá trình đóng BHXH, BHYT, BHTN dưới dạng bản điện tử có ký số.
- Kiểm tra nghĩa vụ trợ cấp thôi việc cho giai đoạn trước 01/01/2009 — phần này doanh nghiệp trả, không do quỹ BHTN chi.

> Kinh nghiệm xử lý hồ sơ: khoảng 1/3 số ca bị từ chối hưởng trợ cấp thất nghiệp đến từ việc đơn vị sử dụng lao động làm thủ tục giảm muộn hơn thời điểm người lao động nghỉ việc. Nhân sự cần đồng bộ ngày nghỉ trong quyết định, ngày giảm BHXH và ngày chốt sổ.`,
  },
  {
    slug: "don-phuong-cham-dut-hop-dong-quy-trinh-5-buoc",
    title: "Đơn phương chấm dứt hợp đồng: quy trình 5 bước để không bị tòa tuyên trái luật",
    dek: "94% số vụ doanh nghiệp thua kiện không vì lý do sai, mà vì trình tự thiếu một biên bản.",
    excerpt:
      "Hướng dẫn trình tự đơn phương chấm dứt hợp đồng lao động đúng Điều 36 Bộ luật Lao động 2019: thời hạn báo trước, thành phần tham gia, mẫu biên bản và cách tính bồi thường khi bị tuyên trái luật.",
    coverUrl: px(36733320, 1200, 760),
    coverCredit: "Vitaly Gariev / Pexels",
    category: "luat-lao-dong",
    author: "Chị HR",
    authorRole: "Cố vấn pháp chế lao động",
    authorNote: "11 năm xử lý hồ sơ thanh tra, hoà giải và tranh chấp lao động cho doanh nghiệp tại TP.HCM.",
    tags: ["sa thải", "kỷ luật lao động", "tranh chấp"],
    publishedAt: "2026-11-19T08:00:00+07:00",
    readingMinutes: 7,
    content: `Điều 36 Bộ luật Lao động 2019 cho phép người sử dụng lao động đơn phương chấm dứt hợp đồng trong một số trường hợp, nhưng đi kèm hai điều kiện ngặt nghèo: **lý do phải thuộc diện luật cho phép** và **trình tự báo trước phải chính xác từng ngày**.

## Năm bước bắt buộc

**Bước 1 — Xác định căn cứ.** Phổ biến nhất là: người lao động thường xuyên không hoàn thành công việc theo tiêu chí đánh giá đã công khai; nghỉ 5 ngày liên tục không lý do (12 ngày, 30 ngày với các mốc khác nhau); không đủ sức khỏe liên tục từ 12 tháng trở lên; bất khả kháng kinh tế.

**Bước 2 — Thu thập bằng chứng.** Bảng chấm công, email nhắc việc, biên bản giao chỉ tiêu, kết quả đánh giá có chữ ký người lao động. Tiêu chí "không hoàn thành công việc" chỉ có giá trị khi đã được nêu trong nội quy hoặc thỏa ước, và đã công bố.

**Bước 3 — Báo trước đúng hạn.** 45 ngày với hợp đồng xác định thời hạn 12–36 tháng; 30 ngày với hợp đồng dưới 12 tháng; 3 ngày làm việc với công việc đặc biệt. Sai mốc báo trước là lý do bị tuyên trái luật nhiều nhất.

**Bước 4 — Lấy ý kiến tổ chức đại diện người lao động.** Với trường hợp chấm dứt vì lý do kinh tế hoặc kỷ luật, sự tham gia của công đoàn cơ sở là điều kiện thủ tục. Thiếu biên bản lấy ý kiến, quyết định dễ bị hủy.

**Bước 5 — Ban hành quyết định và thanh toán.** Quyết định phải gửi trực tiếp cho người lao động trong thời hạn luật định, kèm chốt sổ bảo hiểm, thanh toán trợ cấp thôi việc (nếu có) và tiền lương những ngày chưa nghỉ phép.

## Nếu bị tuyên trái luật, doanh nghiệp trả những gì?

- Nhận người lao động trở lại làm việc theo hợp đồng đã giao kết.
- Tiền lương, BHXH, BHYT, BHTN cho những ngày không được làm việc, cộng thêm ít nhất **2 tháng tiền lương** để bồi thường.
- Trường hợp người lao động không muốn trở lại: thêm trợ cấp thôi việc.
- Trường hợp doanh nghiệp không muốn nhận và người lao động đồng ý: bồi thường thêm theo mức hai bên thỏa thuận.

## Ba chi tiết thường bị bỏ sót

- **Không sa thải lao động đang trong thời gian được bảo vệ**: nghỉ ốm, nghỉ thai sản, nuôi con dưới 12 tháng, đang điều tra tai nạn lao động, hoặc đang bị tạm giữ.
- **Kỷ luật trùng hành vi.** Không được vừa trừ thưởng vừa sa thải cho cùng một vi phạm nếu nội quy không quy định rõ hai chế tài độc lập.
- **Không lưu bằng chứng giao nhận quyết định.** Nên có biên bản gửi qua email có xin thông báo đọc hoặc gửi phát có theo dõi.

> Trong danh mục 92 điểm kiểm toán tuân thủ của chúng tôi, nhóm hồ sơ chấm dứt hợp đồng chiếm tới 18 điểm và cũng là nhóm doanh nghiệp nhỏ mất điểm nhiều nhất. Rà soát lại ba mẫu biên bản gần nhất của bạn là việc nên làm trong tuần này.`,
  },
  {
    slug: "onboarding-30-60-90",
    title: "Onboarding 30–60–90 ngày: kế hoạch mẫu giảm 40% nghỉ việc sớm",
    dek: "Ứng viên nghỉ trong 90 ngày đầu thường không phải vì lương, mà vì tuần đầu tiên quá mơ hồ.",
    excerpt:
      "Mẫu kế hoạch chào đón nhân viên mới theo mốc 30-60-90 ngày: danh sách việc của từng bên, chỉ tiêu từng giai đoạn, biểu mẫu phản hồi và cách đo hiệu quả onboarding.",
    coverUrl: px(5989931, 1200, 760),
    coverCredit: "cottonbro studio / Pexels",
    category: "tuyen-dung",
    author: "Chị HR",
    authorRole: "Chuyên gia Tuyển dụng & Onboarding",
    authorNote: "Đã đóng hơn 1.900 vị trí; thiết kế chương trình onboarding và rubric phỏng vấn cho 40 doanh nghiệp.",
    tags: ["onboarding", "giữ chân nhân tài", "thử việc"],
    publishedAt: "2026-11-26T07:00:00+07:00",
    readingMinutes: 6,
    content: `Trong dữ liệu tuyển dụng của chúng tôi, **62% trường hợp nghỉ việc trong 6 tháng đầu** không nhắc đến lương khi phỏng vấn nghỉ việc. Họ nói: không ai hướng dẫn, không rõ tiêu chí qua thử việc, sếp bận, và đồng nghiệp thì đã quen cách làm cũ.

## Tuần 0: trước ngày nhận việc

- Gửi email chào mừng kèm lịch ngày đầu, bản đồ, người đón, danh sách cần mang.
- Chuẩn bị thiết bị, tài khoản, phân quyền hệ thống — kiểm tra đã đăng nhập được.
- Chỉ định buddy (người đồng hành) cùng bộ phận, thông báo cho cả team về vai trò này.
- Gửi trước bản mục tiêu thử việc để ứng viên đọc cùng gia đình.

## Ngày 1: ba cuộc gặp, không phải mười

Một buổi với tổng giám đốc hoặc giám đốc (15 phút, về định hướng). Một buổi với trưởng bộ phận về kỳ vọng kết quả. Một buổi với buddy đưa đi ăn trưa. Mọi thứ khác — quy định bảo mật, nội quy — nên đưa vào tài liệu để đọc trong tuần, tránh biến ngày đầu thành buổi học pháp lý.

## Mốc 30 ngày: hiểu việc

- Nắm được quy trình chính của vị trí, hoàn thành một nhiệm vụ nhỏ có sản phẩm thật.
- Họp 1-1 đầu tiên: điều gì đang tốt, điều gì gây cản trở.
- Bài đánh giá nhanh: nhân viên tự chấm mức độ rõ ràng về mục tiêu (thang 5).

## Mốc 60 ngày: làm được việc

- Đảm nhận khối lượng 60–70% chỉ số chính thức.
- Nhận phản hồi từ 2 đồng nghiệp liên quan (peer feedback 3 câu hỏi).
- Trưởng bộ phận ghi nhận tiến bộ bằng văn bản, chỉ rõ khoảng cách còn lại.

## Mốc 90 ngày: quyết định tiếp nhận

- Bảng đối chiếu mục tiêu thử việc và kết quả thực tế.
- Họp quyết định: tiếp nhận / gia hạn / kết thúc, kèm lý do bằng số liệu.
- Nếu tiếp nhận: chốt mục tiêu quý tiếp theo và lộ trình phát triển 6 tháng.

## Đo lường onboarding bằng 4 chỉ số

| Chỉ số | Cách lấy | Ngưỡng tốt |
| --- | --- | --- |
| Tỷ lệ qua thử việc | Hồ sơ nhân sự | > 90% |
| Điểm rõ ràng vai trò tuần 2 | Khảo sát 5 câu | > 4,2/5 |
| Nghỉ việc trong 6 tháng | Báo cáo biến động | < 8% |
| Thời gian đạt năng suất kỳ vọng | Đánh giá 90 ngày | < 120 ngày |

> Mẫu kế hoạch onboarding 30–60–90 (file Word + Excel theo dõi + biểu mẫu khảo sát) có trong thư viện tài nguyên của chúng tôi, miễn phí cho doanh nghiệp đăng ký nhận bản tin.`,
  },
  {
    slug: "phong-van-hanh-vi-bo-12-cau",
    title: "Phỏng vấn hành vi: bộ 12 câu hỏi giúp nhận diện ứng viên 'trả lời hay' nhưng làm kém",
    dek: "Mô hình STAR chỉ đáng tin khi người hỏi biết đào sâu vào chi tiết mà ứng viên không chuẩn bị trước.",
    excerpt:
      "Bộ câu hỏi phỏng vấn theo năng lực cho từng vị trí, cách đọc vị câu trả lời mẫu, kỹ thuật đào sâu và bảng chấm điểm thống nhất để giảm thiên kiến khi tuyển.",
    coverUrl: px(36733334, 1200, 760),
    coverCredit: "Vitaly Gariev / Pexels",
    category: "tuyen-dung",
    author: "Chị HR",
    authorRole: "Chuyên gia Tuyển dụng & Onboarding",
    authorNote: "Đã đóng hơn 1.900 vị trí; thiết kế chương trình onboarding và rubric phỏng vấn cho 40 doanh nghiệp.",
    tags: ["phỏng vấn", "STAR", "đánh giá năng lực"],
    publishedAt: "2026-12-03T08:00:00+07:00",
    readingMinutes: 5,
    content: `Ứng viên ngày nay chuẩn bị rất tốt. Họ thuộc công thức STAR và có thể kể một câu chuyện mạch lạc về "tình huống tôi đã cải thiện doanh số". Việc của người phỏng vấn là tìm lớp chi tiết mà một trải nghiệm thật luôn có, còn câu chuyện bịa thì không.

## Nguyên tắc đào sâu

1. Hỏi **cụ thể tên, số, ngày**: "Báo cáo đó anh gửi ngày nào, cho ai?"
2. Hỏi **phần việc của riêng bạn**: "Ai làm phần còn lại?"
3. Hỏi **rào cản thật**: "Kế hoạch ban đầu thất bại ở đâu?"
4. Hỏi **nếu làm lại**: "Bây giờ anh sẽ đổi điều gì?"
5. Im lặng 3 giây sau câu trả lời hay — thông tin thật thường rơi ra ở câu tiếp theo.

## Mười hai câu hỏi theo nhóm năng lực

**Chịu áp lực**
- Kể một tuần bạn phải xử lý ba việc gấp cùng lúc. Bạn quyết định thứ tự thế nào?
- Một lần bạn trễ hạn với khách hàng nội bộ: chuyện gì xảy ra sau đó?

**Tư duy giải quyết vấn đề**
- Mô tả quyết định bạn phải ra khi thiếu 40% dữ liệu.
- Quy trình nào bạn đã xóa bỏ vì nó tốn thời gian mà không tạo giá trị?

**Làm việc nhóm & xung đột**
- Hãy kể mâu thuẫn với đồng nghiệp ngang cấp và cách bạn khép lại nó.
- Một lần bạn bất đồng với cấp trên và vẫn làm theo quyết định cuối cùng.

**Sở hữu kết quả**
- Sai lầm nào trong công việc khiến bạn phải tự sửa bằng ngoài giờ?
- Kết quả nào bạn tự hào nhưng không ai ghi nhận?

**Học hỏi**
- Phản hồi nào bạn ban đầu không đồng ý, sau này thấy đúng?
- Kỹ năng nào bạn tự học trong 6 tháng qua, học bằng cách nào?

## Bảng chấm điểm thống nhất

Chấm mỗi câu theo 4 mức (1 – chưa có bằng chứng, 2 – tình huống giả định, 3 – có thật, còn thiếu chi tiết, 4 – có thật, đủ chi tiết, kết quả đo được). Điều kiện để vòng sau: tổng điểm nhóm năng lực cốt lõi ≥ 12 và không có câu nào điểm 1.

> Thiên kiến lớn nhất trong phỏng vấn không phải ứng viên "nói hay", mà là hai người hỏi chấm cùng câu trả lời theo hai tiêu chí khác nhau. Hãy thống nhất rubric trước khi mở hồ sơ đầu tiên trong ngày.`,
  },
  {
    slug: "thang-luong-3p",
    title: "Thang lương 3P cho doanh nghiệp Việt: công thức thiết kế và ví dụ số thật",
    dek: "Trả theo vị trí, theo năng lực và theo hiệu suất — nhưng bắt đầu từ đâu khi quỹ lương đã vượt 40% doanh thu?",
    excerpt:
      "Hướng dẫn xây dựng hệ thống lương 3P: đánh giá giá trị công việc, khảo sát thị trường, thiết kế dải lương, tỷ lệ cố định – biến phí theo khối và cách truyền thông để tránh sốc lương.",
    coverUrl: px(3861957, 1200, 760),
    coverCredit: "ThisIsEngineering / Pexels",
    category: "quan-tri-nhan-su",
    author: "Chị HR",
    authorRole: "Chuyên gia C&B",
    authorNote: "Thiết kế 126 hệ thống thang lương – khung năng lực – KPI cho doanh nghiệp Việt và doanh nghiệp FDI.",
    tags: ["C&B", "thang lương", "quỹ lương"],
    publishedAt: "2026-11-05T08:00:00+07:00",
    readingMinutes: 8,
    content: `3P là viết tắt của **Position** (trả theo giá trị công việc), **Person** (trả theo năng lực người giữ vị trí) và **Performance** (trả theo kết quả). Mô hình này không mới, nhưng thất bại ở doanh nghiệp Việt thường do làm ngược: bắt đầu từ con số lương mong muốn rồi cắt ghép cho khớp.

## Bước 1 — Đo giá trị công việc

Chấm điểm từng vị trí theo bốn nhóm yếu tố, thang 1000:

| Yếu tố | Trọng số | Nội dung chấm |
| --- | --- | --- |
| Kỹ năng & chuyên môn | 40% | Học vấn, độ phức tạp, kinh nghiệm cần |
| Trách nhiệm | 30% | Quản lý người, quản lý tài sản, ảnh hưởng doanh thu |
| Nỗ lực | 15% | Thể lực, trí lực, áp lực thời gian |
| Điều kiện làm việc | 15% | Môi trường, rủi ro, đi lại |

Kết quả là một **bậc công việc** (job grade) cho từng chức danh, độc lập với tên gọi. Nhân viên kinh doanh bậc 3 có thể ngang chuyên viên phân tích bậc 4.

## Bước 2 — Neo giá thị trường

Chọn phân vị mục tiêu: 50P cho khối vận hành, 65–75P cho khối khan hiếm (kỹ sư dữ liệu, quản lý chuỗi cung ứng), 25–50P cho vị trí dễ tuyển. Dùng dữ liệu khảo sát lương quý và dữ liệu nội bộ của doanh nghiệp cùng ngành, cùng vùng địa lý.

## Bước 3 — Thiết kế dải lương

Công thức phổ biến: **min = 0,8 × midpoint; max = 1,25 × midpoint**; khoảng cách giữa hai bậc liền kề 12–18%; overlap 40–50%. Với doanh nghiệp dưới 100 người, nên giới hạn 8–10 bậc để dễ quản lý.

## Bước 4 — Chia tỷ lệ cố định và biến phí

| Khối | Lương cứng | Thưởng hiệu suất | Hoa hồng |
| --- | --- | --- | --- |
| Vận hành, sản xuất | 85% | 15% | – |
| Kinh doanh | 55% | 15% | 30% |
| Quản lý cấp trung | 70% | 30% | – |
| Khối văn phòng | 88% | 12% | – |

## Bước 5 — Xử lý lực lượng hiện hữu

Đây là bước quyết định thành bại. Với người đang nhận lương **trên dải mới**: đóng băng tăng lương cho tới khi thị trường bắt kịp, hoặc chuyển phần vượt sang phụ cấp có thời hạn. Với người **dưới dải**: lên lịch điều chỉnh theo hai đợt, ưu tiên vị trí rủi ro nghỉ việc cao.

## Truyền thông như thế nào

Không công bố lương từng người, nhưng công khai **nguyên tắc**: vì sao có dải, làm gì để lên bậc, chu kỳ xét lương khi nào, dữ liệu nào dùng để tham chiếu. Sau khi dự án hoàn tất, tỷ lệ nhân viên nói "hiểu cách mình được trả lương" tăng từ trung bình 34% lên 85%.

> Sai lầm tốn kém nhất: thiết kế thang lương theo tên chức danh trên hợp đồng cũ mà không rà soát nội dung công việc thực tế. Trước khi ngồi vào bảng tính, hãy dành hai tuần phỏng vấn mẫu 15 người — đó là khoản đầu tư rẻ nhất của cả dự án.`,
  },
  {
    slug: "hris-hay-excel",
    title: "HRIS hay Excel: khi nào doanh nghiệp 50 nhân sự nên dừng dùng bảng tính",
    dek: "Không phải quy mô, mà là số lần nhập lại một dữ liệu, sẽ quyết định thời điểm bạn cần hệ thống.",
    excerpt:
      "Tiêu chí chọn thời điểm số hoá hồ sơ nhân sự, so sánh chi phí ẩn của Excel với HRIS, lộ trình triển khai 30 ngày và danh sách tính năng chỉ nên mua khi thật sự dùng.",
    coverUrl: px(12969403, 1200, 760),
    coverCredit: "Atlantic Ambience / Pexels",
    category: "cong-nghe-hr",
    author: "Chị HR",
    authorRole: "Chuyên gia chuyển đổi số nhân sự",
    authorNote: "Triển khai HRIS, hợp đồng điện tử và số hoá hơn 410.000 trang hồ sơ lao động.",
    tags: ["HRIS", "chuyển đổi số", "hồ sơ nhân sự"],
    publishedAt: "2026-11-12T08:00:00+07:00",
    readingMinutes: 6,
    content: `Câu hỏi "khi nào nên mua phần mềm nhân sự" thường được trả lời bằng quy mô. Thực tế, quy mô chỉ là triệu chứng. Chúng tôi dùng ba phép thử đơn giản hơn.

## Ba phép thử

**Phép thử trùng lặp.** Một dữ liệu (số CCCD, ngày sinh, bậc lương, mã người phụ thuộc) đang nằm ở mấy nơi? Từ ba chỗ trở lên nghĩa là bạn đã ở ngưỡng nguy hiểm.

**Phép thử truy vấn.** Mất bao lâu để trả lời câu: "Liệt kê lao động có hợp đồng hết hạn trong 60 ngày tới và đang nghỉ thai sản"? Nếu đáp án là "để em lọc file", bạn cần hệ thống.

**Phép thử con người.** Nếu chuyên viên lương nghỉ việc trong 2 tuần, kỳ lương tới có an toàn không? Nếu câu trả lời là "không", tri thức đang nằm trong đầu người chứ không nằm trong quy trình.

## Chi phí ẩn của Excel

Hạng mục | Ước tính cho 60 nhân sự
| --- | --- |
| Thời gian nhập liệu trùng | 6–9 giờ/tuần |
| Rủi ro sai công thức, truy thu | 10–40 triệu/năm |
| Mất dữ liệu khi nghỉ việc | Khó định lượng |
| Chậm báo cáo cho lãnh đạo | 2–3 ngày mỗi kỳ |

So với chi phí HRIS trung bình 1,2–2 triệu đồng/tháng cho dưới 100 người dùng, điểm hoà vốn thường tới trong quý đầu tiên.

## Lộ trình 30 ngày thực tế

1. **Ngày 1–5:** chuẩn hoá danh mục — phòng ban, chức danh, loại hợp đồng, loại nghỉ phép, kiểu phụ cấp. Đây là bước 90% dự án thất bại vì làm tắt.
2. **Ngày 6–15:** nhập dữ liệu nền và số hoá hồ sơ; đối chiếu chéo giữa bản cứng và bản số.
3. **Ngày 16–25:** bật chấm công và nghỉ phép trước, payroll giữ nguyên kênh cũ. Người dùng làm quen với thao tác duyệt trên điện thoại.
4. **Ngày 26–30:** chuyển payroll, chạy song song kỳ cuối cùng, xuất báo cáo quản trị.

## Chỉ mua những gì bạn sẽ dùng

Có giá trị sớm: hồ sơ nhân viên, chấm công – nghỉ phép, hợp đồng & nhắc hạn, phiếu lương điện tử, báo cáo tuân thủ.
Mua sau: tuyển dụng ATS, đánh giá hiệu suất, đào tạo e-learning, phúc lợi linh hoạt. Đừng trả tiền cho module mà phòng nhân sự của bạn còn chưa có quy trình để vận hành.

> Một lưu ý về pháp lý: khi dữ liệu nhân sự nằm trên hệ thống, doanh nghiệp trở thành bên kiểm soát dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP. Cần bổ sung văn bản đồng ý xử lý dữ liệu trong hồ sơ tuyển dụng và phân quyền theo nguyên tắc tối thiểu.`,
  },
  {
    slug: "giu-chan-nhan-su-mua-tet",
    title: "Giữ chân nhân sự trước và sau Tết: 8 biện pháp chi phí thấp, đo được kết quả",
    dek: "Quý I luôn là cao điểm nghỉ việc. Phần lớn quyết định nhảy việc được ấp ủ từ tháng 11.",
    excerpt:
      "Kế hoạch giữ người cho mùa cao điểm: timeline hành động theo tuần, cách dùng thưởng Tết như công cụ gắn kết, chương trình linh hoạt và kịch bản phỏng vấn giữ chân.",
    coverUrl: px(4344860, 1200, 760),
    coverCredit: "Edmond Dantès / Pexels",
    category: "van-hoa-doanh-nghiep",
    author: "Chị HR",
    authorRole: "HRBP cấp cao",
    authorNote: "Phụ trách chương trình giữ chân nhân tài và truyền thông chính sách cho khối bán lẻ, sản xuất.",
    tags: ["giữ chân nhân tài", "thưởng Tết", "nghỉ việc"],
    publishedAt: "2026-12-08T07:00:00+07:00",
    readingMinutes: 5,
    content: `Trong dữ liệu biến động nhân sự của 358 doanh nghiệp chúng tôi theo dõi, **38% số đơn xin nghỉ nộp trong tháng 1 và tháng 2**, và hơn nửa trong số đó đã âm thầm cập nhật hồ sơ tuyển dụng từ tháng 11 năm trước. Muốn giảm nghỉ việc quý I, bạn phải hành động từ quý IV.

## Timeline khuyến nghị

- **Tháng 11:** rà soát nhóm rủi ro cao (top performer, vị trí khan hiếm, người có lương dưới dải).
- **Tháng 12:** công bố nguyên tắc thưởng Tết, tổ chức gặp 1-1 với 20% nhân sự quan trọng.
- **Tháng 1:** chi thưởng đúng hạn, tổ chức tân niên, mở đăng ký ca trực lễ.
- **Tháng 2–3:** phỏng vấn nghỉ việc chuyên sâu, điều chỉnh ngay những điểm được nêu nhiều nhất.

## Tám biện pháp chi phí thấp

1. **Công thức thưởng Tết minh bạch.** Lương tháng 13 không phải quy định pháp luật; nếu không có quy chế, nhân viên tự suy diễn và so sánh. Hãy công bố công thức, không công bố con số từng người.
2. **Tạm ứng trước Tết.** Cho phép ứng 50% thưởng. Dòng tiền cá nhân là lý do thật phía sau nhiều quyết định nghỉ.
3. **Nghỉ phép linh hoạt tuần cận Tết.** Đổi lại bằng cam kết trực sau Tết — chi phí gần bằng 0, tác động rất lớn.
4. **Tăng ca có chọn lọc.** Công khai biểu giá OT và hạn mức đăng ký để tránh kiệt sức nhóm ở lại.
5. **Quà tặng theo nhu cầu.** Khảo sát nhanh 3 lựa chọn thay vì mua chung một loại hộp quà.
6. **Lộ trình lên chức rõ ràng.** Một quyết định nâng bậc có giá trị giữ chân gấp nhiều lần cùng khoản tiền trả thành phụ cấp không tên.
7. **Buddy cho người mới.** Đặc biệt với lao động nhập cư, mối quan hệ xã hội là yếu tố giữ việc mạnh nhất.
8. **Phỏng vấn giữ chân, không chỉ phỏng vấn nghỉ việc.** 30 phút với người đang cân nhắc rời đi rẻ hơn rất nhiều chi phí tuyển và đào tạo lại.

## Đo lường bằng hai con số

- Tỷ lệ nghỉ việc tự nguyện trong 90 ngày sau Tết, tính theo bộ phận.
- Tỷ lệ quay lại làm việc đúng hạn sau kỳ nghỉ.

Khi chỉ số thứ hai giảm ở một ca sản xuất cụ thể, vấn đề thường thuộc về tổ trưởng chứ không thuộc về chính sách công ty.

> Mẫu bảng tính quỹ thưởng Tết và kịch bản 1-1 giữ chân nhân sự có sẵn trong thư viện tài nguyên. Doanh nghiệp dùng gói HR-as-a-Service được chúng tôi chạy mô phỏng tác động ngân sách miễn phí mỗi cuối năm.`,
  },
  {
    slug: "hop-dong-lao-dong-dien-tu",
    title: "Hợp đồng lao động điện tử: giá trị pháp lý và bộ hồ sơ cần lưu",
    dek: "Ký bằng OTP hay chữ ký số? Mỗi loại phù hợp một nhóm lao động khác nhau.",
    excerpt:
      "Hướng dẫn phát hành hợp đồng lao động điện tử: căn cứ pháp lý, yêu cầu về toàn văn và dấu thời gian, cách lưu trữ để dùng khi thanh tra, và quy trình ký cho lao động thời vụ.",
    coverUrl: px(18848927, 1200, 760),
    coverCredit: "Resume Genius / Pexels",
    category: "cong-nghe-hr",
    author: "Chị HR",
    authorRole: "Chuyên gia chuyển đổi số nhân sự",
    authorNote: "Triển khai HRIS, hợp đồng điện tử và số hoá hơn 410.000 trang hồ sơ lao động.",
    tags: ["hợp đồng điện tử", "chữ ký số", "hồ sơ nhân sự"],
    publishedAt: "2026-10-22T08:00:00+07:00",
    readingMinutes: 5,
    content: `Bộ luật Lao động 2019 công nhận hợp đồng lao động được giao kết dưới dạng **dữ liệu điện tử theo quy định pháp luật về giao dịch điện tử**, có giá trị như hợp đồng bằng văn bản. Trên thực tế, doanh nghiệp đã ký hợp đồng điện tử với lao động từ xa, cộng tác viên, và cả lao động thời vụ số lượng lớn.

## Ba điều kiện để hợp đồng điện tử an toàn khi thanh tra

1. **Toàn văn hợp đồng** phải là dữ liệu điện tử đầy đủ nội dung theo Điều 21 Bộ luật Lao động, không phải bản tóm tắt kèm file rời.
2. **Dấu thời gian và tính toàn vẹn**: giao thức ký lưu lại hash tài liệu, thời điểm ký, thiết bị/IP. Bản PDF tải về sau đó phải kiểm tra được chữ ký còn hiệu lực.
3. **Xác thực chủ thể**: chữ ký số công cộng cho quản lý; với lao động phổ thông, định danh bằng số điện thoại OTP (đã đối chiếu CCCD khi tiếp nhận) là phương án khả thi và tiết kiệm hơn.

## So sánh hai phương thức

| Tiêu chí | Chữ ký số công cộng | Ký qua OTP/định danh |
| --- | --- | --- |
| Chi phí/văn bản | Có phí token hoặc licence | Thấp, tính theo gói ký |
| Phù hợp với | Ban giám đốc, quản lý, nhân sự chủ chốt | Lao động phổ thông, thời vụ, cộng tác viên |
| Giá trị chứng cứ | Rất cao | Cao khi có dữ liệu định danh kèm theo |
| Tốc độ triển khai | Cần phát hành chứng thư | Gần như tức thời |

## Bộ hồ sơ cần lưu cho mỗi lao động

- Bản hợp đồng điện tử gốc kèm log ký
- Văn bản đồng ý xử lý dữ liệu cá nhân
- Thỏa thuận thử việc, phụ lục điều chỉnh lương, quyết định nâng bậc
- Biên bản bàn giao tài sản, cam kết bảo mật (NDA) nếu có
- Thông báo chấm dứt và biên bản chốt sổ

## Quy trình ký cho 200 lao động thời vụ trong một buổi

Chuẩn hoá nội dung hợp động một lần → nhập danh sách (họ tên, CCCD, SĐT, bậc lương, ca làm) → gửi link ký qua SMS → tại hiện trường, tổ trưởng hỗ trợ ký bằng OTP → hệ thống tự động đóng dấu thời gian và lưu vào hồ sơ số của từng người → xuất file tổng hợp cho bộ phận bảo hiểm.

> Điểm hay bị bỏ sót: doanh nghiệp lưu bản PDF nhưng **không lưu chứng thư xác thực kèm theo**. Khi cần trình bày trước cơ quan quản lý, chỉ có file PDF mà thiếu log ký thì giá trị chứng cứ giảm đáng kể. Hãy yêu cầu nhà cung cấp cho phép xuất toàn bộ gói chứng từ, không chỉ bản ký.`,
  },
  {
    slug: "nghi-phep-nam-chua-dung",
    title: "Nghỉ phép năm chưa dùng: cho cộng dồn, chi trả hay bắt nghỉ?",
    dek: "Ba lựa chọn, mỗi lựa chọn một hệ quả pháp lý và chi phí khác nhau. Đây là cách 358 doanh nghiệp đang chọn.",
    excerpt:
      "Quy định về nghỉ phép năm theo Điều 113–114 Bộ luật Lao động, xử lý ngày phép chưa nghỉ cuối năm, cách thiết kế chính sách phép hợp lý và bảng theo dõi phép tự động.",
    coverUrl: px(7845062, 1200, 760),
    coverCredit: "Pexels",
    category: "quan-tri-nhan-su",
    author: "Chị HR",
    authorRole: "Chuyên gia C&B",
    authorNote: "Thiết kế 126 hệ thống thang lương – khung năng lực – KPI cho doanh nghiệp Việt và doanh nghiệp FDI.",
    tags: ["nghỉ phép năm", "phúc lợi", "quy chế nội bộ"],
    publishedAt: "2026-10-15T08:00:00+07:00",
    readingMinutes: 5,
    content: `Người lao động làm đủ 12 tháng được 12 ngày phép năm, cộng thêm ngày nghỉ theo thâm niên (cứ 5 năm làm việc thì nghỉ thêm 1 ngày). Khi doanh nghiệp không cho phép chuyển sang năm sau, về bản chất, bạn đang mua lại ngày nghỉ của nhân viên bằng tiền lương.

## Ba cách xử lý ngày phép tồn

| Cách | Ưu điểm | Nhược điểm | Chi phí |
| --- | --- | --- | --- |
| Chi trả ngày chưa nghỉ | Đúng tinh thần bảo vệ người lao động, giảm khiếu nại | Phát sinh chi phí, cần dự phòng | 100% lương ngày phép |
| Cộng dồn có hạn mức (tối đa 5–10 ngày) | Linh hoạt, nhân viên chủ động | Cần theo dõi chặt, dễ vượt hạn mức | Chỉ khi sử dụng |
| Bắt nghỉ trước thời điểm chốt | Giữ chi phí, tốt cho sức khỏe đội ngũ | Khó với sản xuất theo mùa vụ | Không |

Điểm cần lưu ý: pháp luật hiện hành **không bắt buộc** doanh nghiệp trả tiền cho ngày phép chưa nghỉ, trừ khi thoả ước lao động tập thể hoặc quy chế công ty có cam kết. Nhưng cũng chính vì vậy, đây là khoản phúc lợi tạo cảm giác được tôn trọng mạnh nhất so với chi phí bỏ ra.

## Thiết kế chính sách phép cho rõ ràng

- Ghi rõ trong quy chế: hạn mức cộng dồn, thời điểm chốt, trường hợp người lao động đơn phương nghỉ việc thì xử lý ngày đã nghỉ vượt quota ra sao.
- Phân biệt phép năm, phép thâm niên, nghỉ không lương và nghỉ việc riêng có hưởng lương.
- Cho phép đăng ký trước tối thiểu 5 ngày làm việc, nhưng có cơ chế linh hoạt cho phép khẩn cấp (người thân ốm, tang gia).
- Trưởng bộ phận thấy được **tỷ lệ sử dụng phép** của team như một chỉ số sức khỏe tổ chức.

## Tính chi phí thật

Một công ty 100 nhân sự, lương bình quân 12 triệu, tỷ lệ phép tồn cuối năm trung bình 2,4 ngày. Nếu chi trả toàn bộ, chi phí khoảng **115 triệu đồng/năm**. Nếu giới hạn cộng dồn 6 ngày và khuyến khích nghỉ trong năm qua chương trình "ngày nghỉ thứ Sáu của quý", chi phí thực tế thường giảm còn khoảng 40%.

> Khuyên thật lòng: nếu bạn làm trong ngành dịch vụ, hãy công khai chính sách phép ngay trong tin tuyển dụng. Số ứng viên chất lượng tăng lên nhiều hơn khoản chi phí bạn phải gánh.`,
  },
];

export const jobsSeed = [
  {
    slug: "truong-phong-hcns",
    title: "Trưởng phòng Hành chính – Nhân sự",
    department: "Nhân sự",
    location: "Hà Nội",
    level: "Quản lý cấp phòng",
    salaryMin: 35000000,
    salaryMax: 55000000,
    employmentType: "Chính thức",
    summary:
      "Điều hành toàn bộ hoạt động nhân sự cho khối văn phòng 180 người và hệ thống chi nhánh, trực tiếp báo cáo Tổng giám đốc.",
    responsibilities: [
      "Xây dựng và kiểm soát quỹ lương, kế hoạch tuyển dụng quý",
      "Hoàn thiện hệ thống đánh giá, khung năng lực và chính sách phúc lợi",
      "Quản trị rủi ro pháp lý lao động, làm việc với cơ quan quản lý nhà nước",
      "Đào tạo và phát triển đội ngũ 6 nhân sự phòng HCNS",
    ],
    requirements: [
      "Tối thiểu 5 năm ở vị trí tương đương, từng làm doanh nghiệp từ 200 lao động",
      "Nắm chắc Bộ luật Lao động, Luật BHXH, thuế TNCN",
      "Tiếng Anh đọc hiểu văn bản chuyên ngành, giao tiếp tốt",
      "Thành thạo ít nhất một hệ thống HRIS",
    ],
    perks: ["Thưởng hiệu suất 2–3 tháng lương", "Bảo hiểm sức khỏe cao cấp", "Lộ trình lên Giám đốc Nhân sự"],
    postedAt: "2026-12-18T09:00:00+07:00",
    closingAt: "2027-02-28T23:59:00+07:00",
  },
  {
    slug: "chuyen-vien-cong-loi",
    title: "Chuyên viên C&B (Tiền lương & Phúc lợi)",
    department: "Nhân sự",
    location: "TP. Hồ Chí Minh",
    level: "Chuyên viên",
    salaryMin: 20000000,
    salaryMax: 30000000,
    employmentType: "Chính thức",
    summary:
      "Phụ trách vận hành bảng lương cho 600 lao động khối bán lẻ, tính OT, thưởng kinh doanh và kê khai bảo hiểm.",
    responsibilities: [
      "Đối chiếu chấm công, tính lương hằng tháng cho 600 nhân sự",
      "Kê khai BHXH, BHYT, BHTN, quyết toán thuế TNCN",
      "Rà soát và đề xuất điều chỉnh thang lương theo vùng",
      "Giải đáp khiếu nại lương, soạn phụ lục hợp đồng",
    ],
    requirements: [
      "2–4 năm kinh nghiệm payroll, đã làm doanh nghiệp trên 300 lao động",
      "Thành thạo Excel nâng cao; biết 1Office/Base/Bratus là lợi thế",
      "Cẩn trọng, chịu được áp lực theo kỳ chốt số",
    ],
    perks: ["Phép năm 14 ngày", "Xét tăng lương 2 lần/năm", "Hỗ trợ ăn trưa 730.000đ"],
    postedAt: "2026-12-26T09:00:00+07:00",
    closingAt: "2027-02-15T23:59:00+07:00",
  },
  {
    slug: "chuyen-vien-tuy-dung-it",
    title: "Chuyên viên Tuyển dụng Công nghệ (IT Recruiter)",
    department: "Tuyển dụng",
    location: "Hà Nội / Hybrid",
    level: "Chuyên viên cao cấp",
    salaryMin: 22000000,
    salaryMax: 38000000,
    employmentType: "Chính thức",
    summary:
      "Tìm kiếm kỹ sư backend, data, DevOps cho khách hàng doanh nghiệp; quản lý pipeline từ nguồn ứng viên đến nhận việc.",
    responsibilities: [
      "Phụ trách trung bình 6 vị trí công nghệ cùng lúc",
      "Chủ động tìm nguồn trên LinkedIn, GitHub, cộng đồng kỹ thuật",
      "Phỏng vấn vòng 1, viết báo cáo đánh giá ứng viên",
      "Chăm sóc kho ứng viên và xây dựng thương hiệu tuyển dụng",
    ],
    requirements: [
      "Từ 2 năm headhunt hoặc in-house recruiter mảng IT",
      "Hiểu các vị trí kỹ thuật: framework, hệ thống, quy trình phát triển",
      "Kỹ năng thương lượng offer và quản lý kỳ vọng",
    ],
    perks: ["Lương theo hiệu suất không trần", "Cấp laptop", "Nghỉ thứ Sáu linh hoạt"],
    postedAt: "2026-12-28T09:00:00+07:00",
    closingAt: "2027-03-10T23:59:00+07:00",
  },
  {
    slug: "chuyen-vien-cong-tac-xa-hoi",
    title: "Chuyên viên Quan hệ lao động & Pháp chế nhân sự",
    department: "Pháp chế",
    location: "Bình Dương",
    level: "Chuyên viên cao cấp",
    salaryMin: 25000000,
    salaryMax: 40000000,
    employmentType: "Chính thức",
    summary:
      "Làm việc với công đoàn cơ sở và quản lý nhà nước cho nhà máy 1.200 lao động; xử lý kỷ luật, tranh chấp và nội quy lao động.",
    responsibilities: [
      "Soạn và rà soát nội quy lao động, thoả ước tập thể, quy chế",
      "Tham gia đối thoại định kỳ và hoà giải tranh chấp",
      "Đào tạo quản lý tổ/ nhóm về trình tự xử lý kỷ luật",
      "Cập nhật văn bản mới và đề xuất điều chỉnh chính sách",
    ],
    requirements: [
      "Tốt nghiệp Luật, từ 4 năm kinh nghiệm quan hệ lao động",
      "Từng xử lý hồ sơ thanh tra hoặc tố tụng lao động",
      "Kỹ năng viết văn bản và đàm phán",
    ],
    perks: ["Nhà ở ca trực miễn phí", "Bảo hiểm sức khỏe gia đình", "Thưởng thâm niên"],
    postedAt: "2026-12-12T09:00:00+07:00",
    closingAt: "2027-02-20T23:59:00+07:00",
  },
  {
    slug: "hrbp-khi-sales",
    title: "HR Business Partner khối Kinh doanh",
    department: "Nhân sự",
    location: "Đà Nẵng",
    level: "Quản lý",
    salaryMin: 30000000,
    salaryMax: 48000000,
    employmentType: "Chính thức",
    summary:
      "Đối tác nhân sự của khối bán hàng 12 tỉnh miền Trung: tổ chức nhân sự, chính sách thưởng và phát triển quản lý khu vực.",
    responsibilities: [
      "Đồng hành cùng Giám đốc vùng trong quyết định nhân sự",
      "Thiết kế và vận hành chính sách hoa hồng, thi đua",
      "Đánh giá kế nhiệm, đào tạo quản lý cấp trung",
      "Phân tích biến động và đề xuất biện pháp giữ chân",
    ],
    requirements: [
      "Từ 5 năm HR, trong đó 2 năm phụ trách khối kinh doanh",
      "Thành thạo phân tích dữ liệu nhân sự",
      "Sẵn sàng công tác 30% thời gian",
    ],
    perks: ["Xe công tác", "Thưởng theo doanh thu vùng", "Lộ trình HR Director"],
    postedAt: "2026-12-30T09:00:00+07:00",
    closingAt: "2027-03-01T23:59:00+07:00",
  },
  {
    slug: "thuc-tap-sinh-nhan-su",
    title: "Thực tập sinh Tuyển dụng & Truyền thông nội bộ",
    department: "Tuyển dụng",
    location: "Hà Nội",
    level: "Thực tập sinh",
    salaryMin: 4000000,
    salaryMax: 6000000,
    employmentType: "Thực tập có hưởng lương",
    summary:
      "Tham gia đăng tin, lọc hồ sơ, gọi phỏng vấn và sản xuất nội dung trang tuyển dụng. Có người hướng dẫn kèm 1-1 hằng tuần.",
    responsibilities: [
      "Đăng và tối ưu tin tuyển dụng trên các kênh",
      "Sơ lọc hồ sơ, sắp xếp lịch phỏng vấn",
      "Viết bài truyền thông nội bộ, chuẩn bị sự kiện",
      "Tổng hợp dữ liệu tuyển dụng hằng tuần",
    ],
    requirements: [
      "Sinh viên năm cuối hoặc mới tốt nghiệp ngành Nhân lực, Luật, Kinh tế",
      "Viết tiếng Việt tốt, chủ động, cẩn thận",
      "Cam kết tối thiểu 4 buổi/tuần trong 3 tháng",
    ],
    perks: ["Xét tuyển chính thức sau thực tập", "Được đào tạo phỏng vấn STAR", "Hỗ trợ dấu thực tập"],
    postedAt: "2026-12-29T09:00:00+07:00",
    closingAt: "2027-02-10T23:59:00+07:00",
  },
];
